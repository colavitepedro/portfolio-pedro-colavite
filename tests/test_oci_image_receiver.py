import gzip
import importlib.util
import stat
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

RECEIVER_PATH = Path(__file__).resolve().parents[1] / "deploy" / "oci" / "receive-image.py"
SPEC = importlib.util.spec_from_file_location("portfolio_receive_image", RECEIVER_PATH)
assert SPEC is not None and SPEC.loader is not None
receiver = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(receiver)


class ImageReceiverValidationTests(unittest.TestCase):
    def test_parses_only_expected_release_command(self) -> None:
        release_id = "a" * 40 + "-123456-2"
        self.assertEqual(receiver.parse_forced_command(f"deploy {release_id}"), release_id)

    def test_rejects_shell_syntax_in_forced_command(self) -> None:
        release_id = "a" * 40 + "-123456-2"
        with self.assertRaises(receiver.DeployError):
            receiver.parse_forced_command(f"deploy {release_id};id")

    def test_local_image_reference_uses_only_validated_tag(self) -> None:
        release_id = "a" * 40 + "-123456-2"
        self.assertEqual(receiver.image_reference(release_id), f"portfolio-pedro:{release_id}")
        with self.assertRaises(receiver.DeployError):
            receiver.image_reference("../../etc/passwd")

    def test_rootless_socket_uses_runtime_uid(self) -> None:
        self.assertEqual(receiver.docker_socket(1234), "unix:///run/user/1234/docker.sock")

    def test_compressed_image_archive_has_expansion_limit(self) -> None:
        with tempfile.TemporaryDirectory() as temp_dir:
            path = Path(temp_dir) / "small.tar.gz"
            path.write_bytes(gzip.compress(bytes(2048)))
            receiver.validate_compressed_archive(path, max_expanded_bytes=4096)
            with self.assertRaises(receiver.DeployError):
                receiver.validate_compressed_archive(path, max_expanded_bytes=1024)

    def test_disk_reservation_covers_archive_expansion_and_headroom(self) -> None:
        minimum_required = (
            receiver.MAX_ARCHIVE_BYTES
            + receiver.MAX_TAR_STREAM_BYTES
            + 2 * 1024**3
        )
        self.assertGreaterEqual(receiver.MIN_FREE_BYTES, minimum_required)

    def test_termination_signal_after_commit_is_deferred(self) -> None:
        with (
            patch.object(receiver, "TRANSACTION_FINAL", True, create=True),
            patch.object(receiver, "PENDING_TERMINATION_SIGNAL", None, create=True),
        ):
            receiver.signal_handler(receiver.signal.SIGTERM, None)
            self.assertEqual(receiver.PENDING_TERMINATION_SIGNAL, receiver.signal.SIGTERM)

    def test_termination_signal_during_promotion_is_deferred(self) -> None:
        with patch.object(receiver, "PENDING_TERMINATION_SIGNAL", None):
            with receiver.termination_signals_blocked():
                self.assertTrue(receiver.DEFER_TERMINATION_SIGNALS)
                receiver.signal_handler(receiver.signal.SIGHUP, None)
                self.assertEqual(receiver.PENDING_TERMINATION_SIGNAL, receiver.signal.SIGHUP)
            self.assertFalse(receiver.DEFER_TERMINATION_SIGNALS)

    def test_state_file_round_trips_tags_with_private_permissions(self) -> None:
        current = "a" * 40 + "-123456-2"
        previous = "b" * 40 + "-123455-1"
        with tempfile.TemporaryDirectory() as temp_dir:
            root = Path(temp_dir)
            with (
                patch.object(receiver, "APP_ROOT", root),
                patch.object(receiver, "STATE_FILE", root / "current.env"),
            ):
                receiver.write_state(current, previous)
                self.assertEqual(receiver.read_state(), (current, previous))
                self.assertEqual(stat.S_IMODE((root / "current.env").stat().st_mode), 0o600)


if __name__ == "__main__":
    unittest.main()
