#!/usr/bin/env python3
"""Atualiza o container do portfólio usando artefato do runner self-hosted."""

import fcntl
import http.client
import gzip
import json
import os
import pwd
import re
import shutil
import signal
import stat
import subprocess
import sys
import tempfile
import time
import zlib
from contextlib import contextmanager
from pathlib import Path

APP_ROOT = Path("/srv/portfolio-pedro")
COMPOSE_FILE = Path("/etc/portfolio-pedro/compose.yaml")
STATE_FILE = APP_ROOT / "current.env"
LOCK_FILE = APP_ROOT / ".deploy.lock"
DOCKER_BIN = "/usr/bin/docker"
IMAGE_REPOSITORY = "portfolio-pedro"
DOCKER_CONTAINER = "portfolio-pedro"
HEALTH_HOST = "127.0.0.1"
HEALTH_PORT = 3001
HEALTH_PATH = "/"
MAX_ARCHIVE_BYTES = 512 * 1024 * 1024
MAX_TAR_STREAM_BYTES = 2 * 1024**3
MAX_IMAGE_BYTES = 1024**3
MIN_FREE_BYTES = 5 * 1024**3
MIN_FREE_AFTER_LOAD = 1024**3
MIN_FREE_INODES = 50_000
RELEASE_PATTERN = re.compile(r"^[0-9a-f]{40}-[0-9]+-[0-9]+$")
DEFER_TERMINATION_SIGNALS = False
TRANSACTION_FINAL = False
PENDING_TERMINATION_SIGNAL: int | None = None


class DeployError(Exception):
    pass


def require(condition: bool, message: str) -> None:
    if not condition:
        raise DeployError(message)


def parse_deploy_command(command: str) -> str:
    match = re.fullmatch(r"deploy ([0-9a-f]{40}-[0-9]+-[0-9]+)", command)
    require(match is not None, "comando de deploy não permitido")
    release_id = match.group(1)
    require(RELEASE_PATTERN.fullmatch(release_id) is not None, "ID de release inválido")
    return release_id


def validate_compressed_archive(archive_path: Path, max_expanded_bytes: int = MAX_TAR_STREAM_BYTES) -> int:
    total_expanded = 0
    try:
        with gzip.open(archive_path, "rb") as stream:
            while True:
                chunk = stream.read(1024 * 1024)
                if not chunk:
                    break
                total_expanded += len(chunk)
                require(total_expanded <= max_expanded_bytes, "imagem descompactada excede o limite")
    except (OSError, EOFError, zlib.error) as error:
        raise DeployError("arquivo da imagem gzip inválido ou truncado") from error
    return total_expanded


def receive_image_archive() -> Path:
    fd, raw_path = tempfile.mkstemp(prefix=".incoming-image-", suffix=".tar.gz", dir=APP_ROOT)
    archive_path = Path(raw_path)
    total = 0
    try:
        with os.fdopen(fd, "wb") as output:
            while True:
                chunk = sys.stdin.buffer.read(1024 * 1024)
                if not chunk:
                    break
                total += len(chunk)
                require(total <= MAX_ARCHIVE_BYTES, "imagem comprimida excede 512 MiB")
                output.write(chunk)
            output.flush()
            os.fsync(output.fileno())
        require(total > 0, "arquivo de imagem vazio")
        return archive_path
    except Exception:
        try:
            archive_path.unlink()
        except FileNotFoundError:
            pass
        raise


def docker_socket(uid: int) -> str:
    return f"unix:///run/user/{uid}/docker.sock"


def docker_environment() -> dict[str, str]:
    environment = os.environ.copy()
    environment["HOME"] = pwd.getpwuid(os.geteuid()).pw_dir
    environment["DOCKER_HOST"] = docker_socket(os.geteuid())
    return environment


def run_docker(
    arguments: list[str],
    *,
    env: dict[str, str],
    timeout: int = 120,
    input_data: bytes | None = None,
    capture_stdout: bool = False,
) -> str:
    command = [DOCKER_BIN, "--host", env["DOCKER_HOST"], *arguments]
    try:
        result = subprocess.run(
            command,
            check=False,
            input=input_data,
            stdin=subprocess.DEVNULL if input_data is None else None,
            stdout=subprocess.PIPE if capture_stdout else subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            text=False,
            env=env,
            timeout=timeout,
        )
    except (OSError, subprocess.TimeoutExpired) as error:
        raise DeployError("comando Docker indisponível ou expirado") from error
    require(result.returncode == 0, "operação Docker falhou")
    return result.stdout.decode("utf-8", errors="replace").strip() if capture_stdout else ""


def validate_rootless_docker(env: dict[str, str]) -> Path:
    options_text = run_docker(
        ["info", "--format", "{{json .SecurityOptions}}"],
        env=env,
        capture_stdout=True,
        timeout=30,
    )
    try:
        options = json.loads(options_text)
    except json.JSONDecodeError as error:
        raise DeployError("resposta inválida do Docker daemon") from error
    require(
        isinstance(options, list) and any("rootless" in str(option).lower() for option in options),
        "o daemon Docker não está em modo rootless",
    )
    docker_root = Path(
        run_docker(["info", "--format", "{{.DockerRootDir}}"], env=env, capture_stdout=True, timeout=30)
    )
    require(docker_root.is_dir() and not docker_root.is_symlink(), "diretório de dados do Docker rootless inválido")
    run_docker(["compose", "version"], env=env, capture_stdout=True, timeout=30)
    return docker_root


def validate_paths(docker_root: Path) -> None:
    require(APP_ROOT.is_dir() and not APP_ROOT.is_symlink(), "diretório de deploy não preparado")
    app_stat = APP_ROOT.stat(follow_symlinks=False)
    require(app_stat.st_uid == os.geteuid(), "diretório de deploy deve pertencer à conta rootless")
    require(stat.S_IMODE(app_stat.st_mode) == 0o700, "diretório de deploy precisa ter modo 0700")

    compose_dir = COMPOSE_FILE.parent
    require(compose_dir.is_dir() and not compose_dir.is_symlink(), "diretório Compose ausente ou inválido")
    compose_dir_stat = compose_dir.stat(follow_symlinks=False)
    require(compose_dir_stat.st_uid == 0, "diretório Compose precisa pertencer a root")
    require(not (stat.S_IMODE(compose_dir_stat.st_mode) & 0o022), "diretório Compose não pode ser gravável por grupo/outros")

    require(COMPOSE_FILE.is_file() and not COMPOSE_FILE.is_symlink(), "arquivo Compose ausente ou inválido")
    compose_stat = COMPOSE_FILE.stat(follow_symlinks=False)
    require(compose_stat.st_uid == 0, "arquivo Compose precisa pertencer a root")
    require(not (stat.S_IMODE(compose_stat.st_mode) & 0o022), "arquivo Compose não pode ser gravável por grupo/outros")

    for path in (APP_ROOT, docker_root):
        filesystem = os.statvfs(path)
        require(filesystem.f_frsize > 0, "tamanho de bloco do filesystem inválido")
        available = filesystem.f_bavail * filesystem.f_frsize
        require(available >= MIN_FREE_BYTES, "menos de 5 GiB livres no filesystem do deploy/Docker")
        require(filesystem.f_favail >= MIN_FREE_INODES, "inodes livres insuficientes no filesystem")


def check_post_load_capacity(docker_root: Path) -> None:
    filesystem = os.statvfs(docker_root)
    require(filesystem.f_frsize > 0, "tamanho de bloco do filesystem inválido")
    available = filesystem.f_bavail * filesystem.f_frsize
    require(available >= MIN_FREE_AFTER_LOAD, "menos de 1 GiB livre após carregar a imagem")


def acquire_deploy_lock() -> int:
    descriptor = os.open(LOCK_FILE, os.O_CREAT | os.O_RDWR | os.O_NOFOLLOW, 0o600)
    try:
        lock_stat = os.fstat(descriptor)
        require(stat.S_ISREG(lock_stat.st_mode), "arquivo de lock inválido")
        require(lock_stat.st_uid == os.geteuid(), "arquivo de lock com proprietário incorreto")
        require(stat.S_IMODE(lock_stat.st_mode) == 0o600, "arquivo de lock precisa ter modo 0600")
        fcntl.flock(descriptor, fcntl.LOCK_EX | fcntl.LOCK_NB)
        return descriptor
    except BlockingIOError as error:
        os.close(descriptor)
        raise DeployError("já existe um deploy em andamento") from error
    except Exception:
        os.close(descriptor)
        raise


def read_state() -> tuple[str | None, str | None]:
    if not os.path.lexists(STATE_FILE):
        return None, None
    require(STATE_FILE.is_file() and not STATE_FILE.is_symlink(), "arquivo de estado do deploy inválido")
    state_stat = STATE_FILE.stat(follow_symlinks=False)
    require(state_stat.st_size <= 1024, "arquivo de estado do deploy grande demais")
    require(state_stat.st_uid == os.geteuid(), "arquivo de estado com proprietário incorreto")
    require(stat.S_IMODE(state_stat.st_mode) == 0o600, "arquivo de estado precisa ter modo 0600")
    values: dict[str, str] = {}
    for line in STATE_FILE.read_text(encoding="ascii").splitlines():
        key, separator, value = line.partition("=")
        require(separator == "=" and key in ("PORTFOLIO_IMAGE_TAG", "PORTFOLIO_PREVIOUS_TAG"), "estado do deploy inválido")
        values[key] = value
    current = values.get("PORTFOLIO_IMAGE_TAG") or None
    previous = values.get("PORTFOLIO_PREVIOUS_TAG") or None
    require(current is None or RELEASE_PATTERN.fullmatch(current) is not None, "tag atual inválida")
    require(previous is None or RELEASE_PATTERN.fullmatch(previous) is not None, "tag anterior inválida")
    return current, previous


def write_state(current: str, previous: str | None) -> None:
    require(RELEASE_PATTERN.fullmatch(current) is not None, "tag atual inválida")
    require(previous is None or RELEASE_PATTERN.fullmatch(previous) is not None, "tag anterior inválida")
    contents = f"PORTFOLIO_IMAGE_TAG={current}\nPORTFOLIO_PREVIOUS_TAG={previous or ''}\n"
    descriptor, raw_path = tempfile.mkstemp(prefix=".state-", dir=APP_ROOT)
    temporary = Path(raw_path)
    try:
        os.fchmod(descriptor, 0o600)
        with os.fdopen(descriptor, "w", encoding="ascii") as output:
            output.write(contents)
            output.flush()
            os.fsync(output.fileno())
        os.replace(temporary, STATE_FILE)
        directory_fd = os.open(APP_ROOT, os.O_RDONLY | getattr(os, "O_DIRECTORY", 0))
        try:
            os.fsync(directory_fd)
        finally:
            os.close(directory_fd)
    finally:
        try:
            temporary.unlink()
        except FileNotFoundError:
            pass


def image_reference(release_id: str) -> str:
    require(RELEASE_PATTERN.fullmatch(release_id) is not None, "ID de release inválido")
    return f"{IMAGE_REPOSITORY}:{release_id}"


def running_release(env: dict[str, str]) -> str | None:
    try:
        image = run_docker(
            ["inspect", "--format", "{{.Config.Image}}", DOCKER_CONTAINER],
            env=env,
            capture_stdout=True,
            timeout=15,
        )
    except DeployError:
        return None
    prefix = f"{IMAGE_REPOSITORY}:"
    if not image.startswith(prefix):
        return None
    release_id = image[len(prefix) :]
    return release_id if RELEASE_PATTERN.fullmatch(release_id) else None


def compose_arguments(action: list[str]) -> list[str]:
    return [
        "compose",
        "--project-name",
        "portfolio-pedro",
        "--file",
        str(COMPOSE_FILE),
        *action,
    ]


def load_image_archive(archive_path: Path, release_id: str, env: dict[str, str], docker_root: Path) -> None:
    run_docker(["image", "load", "--input", str(archive_path)], env=env, timeout=600)
    platform = run_docker(
        ["image", "inspect", "--format", "{{.Os}}/{{.Architecture}}", image_reference(release_id)],
        env=env,
        capture_stdout=True,
        timeout=30,
    )
    require(platform == "linux/arm64", "imagem não corresponde à VM arm64")
    image_size = run_docker(
        ["image", "inspect", "--format", "{{.Size}}", image_reference(release_id)],
        env=env,
        capture_stdout=True,
        timeout=30,
    )
    require(image_size.isdigit(), "tamanho de imagem inválido")
    if int(image_size) > MAX_IMAGE_BYTES:
        try:
            run_docker(["image", "rm", image_reference(release_id)], env=env, timeout=30)
        except DeployError:
            pass
        raise DeployError("imagem excede o limite de 1 GiB")
    check_post_load_capacity(docker_root)


def compose_up(release_id: str, env: dict[str, str]) -> None:
    up_env = env | {"PORTFOLIO_IMAGE_TAG": release_id}
    run_docker(compose_arguments(["up", "-d", "--no-build"]), env=up_env, timeout=180)


def compose_down(release_id: str, env: dict[str, str]) -> None:
    down_env = env | {"PORTFOLIO_IMAGE_TAG": release_id}
    run_docker(compose_arguments(["down"]), env=down_env, timeout=120)


def healthy_http() -> bool:
    try:
        connection = http.client.HTTPConnection(HEALTH_HOST, HEALTH_PORT, timeout=2)
        connection.request("GET", HEALTH_PATH)
        response = connection.getresponse()
        response.read(1024)
        result = 200 <= response.status < 300
        connection.close()
        return result
    except (OSError, http.client.HTTPException):
        return False


def container_healthy(env: dict[str, str], release_id: str) -> bool:
    try:
        image = run_docker(
            ["inspect", "--format", "{{.Config.Image}}", DOCKER_CONTAINER],
            env=env,
            capture_stdout=True,
            timeout=10,
        )
        status = run_docker(
            ["inspect", "--format", "{{.State.Health.Status}}", DOCKER_CONTAINER],
            env=env,
            capture_stdout=True,
            timeout=10,
        )
    except DeployError:
        return False
    return image == image_reference(release_id) and status == "healthy" and healthy_http()


def wait_for_health(env: dict[str, str], release_id: str, timeout: int = 90) -> bool:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        if container_healthy(env, release_id):
            return True
        time.sleep(2)
    return False


@contextmanager
def termination_signals_blocked():
    global DEFER_TERMINATION_SIGNALS
    previous_defer = DEFER_TERMINATION_SIGNALS
    DEFER_TERMINATION_SIGNALS = True
    previous_mask = signal.pthread_sigmask(
        signal.SIG_BLOCK,
        (signal.SIGTERM, signal.SIGHUP, signal.SIGINT),
    )
    try:
        yield
    finally:
        signal.pthread_sigmask(signal.SIG_SETMASK, previous_mask)
        DEFER_TERMINATION_SIGNALS = previous_defer


def handle_deploy(release_id: str) -> None:
    global TRANSACTION_FINAL, PENDING_TERMINATION_SIGNAL
    TRANSACTION_FINAL = False
    PENDING_TERMINATION_SIGNAL = None
    lock_fd = acquire_deploy_lock()
    archive_path: Path | None = None
    signal.alarm(900)
    try:
        env = docker_environment()
        docker_root = validate_rootless_docker(env)
        validate_paths(docker_root)
        current_tag, previous_tag = read_state()
        live_tag = running_release(env)
        old_tag = live_tag or current_tag
        older_tag = previous_tag

        archive_path = receive_image_archive()
        validate_compressed_archive(archive_path)
        signal.alarm(0)
        with termination_signals_blocked():
            try:
                load_image_archive(archive_path, release_id, env, docker_root)
            except DeployError:
                try:
                    run_docker(["image", "rm", image_reference(release_id)], env=env, timeout=30)
                except DeployError:
                    pass
                raise
            try:
                compose_up(release_id, env)
                if not wait_for_health(env, release_id):
                    raise DeployError("container não ficou saudável em 90 segundos")
                write_state(release_id, old_tag)
                TRANSACTION_FINAL = True
                if older_tag and older_tag not in (release_id, old_tag):
                    try:
                        run_docker(["image", "rm", image_reference(older_tag)], env=env, timeout=30)
                    except DeployError:
                        pass
            except (DeployError, OSError, subprocess.SubprocessError) as error:
                rollback_ok = False
                if old_tag:
                    try:
                        compose_up(old_tag, env)
                        if wait_for_health(env, old_tag):
                            write_state(old_tag, older_tag)
                            rollback_ok = True
                    except (DeployError, OSError, subprocess.SubprocessError):
                        pass
                else:
                    try:
                        compose_down(release_id, env)
                        try:
                            STATE_FILE.unlink()
                        except FileNotFoundError:
                            pass
                        rollback_ok = True
                    except (DeployError, OSError, subprocess.SubprocessError):
                        pass
                if rollback_ok:
                    TRANSACTION_FINAL = True
                    try:
                        run_docker(["image", "rm", image_reference(release_id)], env=env, timeout=30)
                    except DeployError:
                        pass
                    raise DeployError("deploy falhou; versão anterior foi restaurada") from error
                TRANSACTION_FINAL = True
                raise DeployError("deploy e rollback falharam; intervenção necessária") from error
        print(f"Container {release_id} ativado e verificado.")
    finally:
        signal.alarm(0)
        with termination_signals_blocked():
            if archive_path is not None:
                try:
                    archive_path.unlink()
                except FileNotFoundError:
                    pass
            os.close(lock_fd)


def signal_handler(signum: int, _frame: object) -> None:
    global PENDING_TERMINATION_SIGNAL
    if signum == signal.SIGALRM:
        raise DeployError("tempo máximo de recebimento e pré-validação do pacote excedido")
    if DEFER_TERMINATION_SIGNALS or TRANSACTION_FINAL:
        PENDING_TERMINATION_SIGNAL = signum
        return
    raise DeployError("sinal de encerramento recebido pelo deploy")


def main() -> int:
    os.umask(0o077)
    for signum in (signal.SIGALRM, signal.SIGTERM, signal.SIGHUP, signal.SIGINT):
        signal.signal(signum, signal_handler)
    try:
        require(pwd.getpwuid(os.geteuid()).pw_name == "portfolio-deploy", "usuário de deploy incorreto")
        release_id = parse_deploy_command(os.environ.get("PORTFOLIO_DEPLOY_COMMAND", ""))
        handle_deploy(release_id)
        return 0
    except (DeployError, OSError, subprocess.SubprocessError) as error:
        print(f"Deploy recusado ou revertido: {error}", file=sys.stderr)
        return 1
    finally:
        signal.alarm(0)


if __name__ == "__main__":
    raise SystemExit(main())
