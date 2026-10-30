import Link from "next/link";

export type Locale = "pt" | "en";

type LanguageSwitchProps = {
  locale: Locale;
  href: string;
};

export default function LanguageSwitch({ locale, href }: LanguageSwitchProps) {
  const current = locale === "pt" ? "PT" : "EN";
  const next = locale === "pt" ? "EN" : "PT";
  const label = locale === "pt" ? "Selecionar idioma" : "Choose language";
  const nextLabel = locale === "pt" ? "Switch to English" : "Mudar para português";

  return (
    <div className="language-switch" role="group" aria-label={label}>
      <span aria-current="page">{current}</span>
      <Link href={href} lang={locale === "pt" ? "en" : "pt-BR"} aria-label={nextLabel}>
        {next}
      </Link>
    </div>
  );
}
