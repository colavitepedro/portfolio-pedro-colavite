import Link from "next/link";
import LanguageSwitch, { type Locale } from "./LanguageSwitch";
import ProjectArchive from "../ProjectArchive";
import { collaborations, publicRepositories } from "../data/github-projects";

const copy = {
  pt: {
    navLabel: "Navegação do catálogo",
    back: "Voltar aos destaques",
    kicker: "Arquivo de projetos · snapshot 28/10/2026",
    title: "Projetos e repositórios",
    intro: "Código público em web, mobile, commerce e projetos acadêmicos. Pesquise por nome, assunto ou linguagem.",
    ownRepositories: "repositórios públicos próprios",
    collaborationCount: "colaboração identificada",
    sectionTitle: "Repositórios",
    sectionIntro: "Pesquise pelo nome, tecnologia ou assunto; o filtro usa a linguagem principal indicada pelo GitHub.",
    caseLink: "Projeto técnico: LLMs e agentes",
    name: "Pedro Colavite Conilho",
  },
  en: {
    navLabel: "Project archive navigation",
    back: "Back to selected work",
    kicker: "Project archive · snapshot 2026-10-28",
    title: "Projects and repositories",
    intro: "Public work across web, mobile, e-commerce, and coursework. Search by name, topic, or language.",
    ownRepositories: "public repositories owned by Pedro",
    collaborationCount: "verified collaboration",
    sectionTitle: "Repository archive",
    sectionIntro: "Search by name, technology, or topic, or filter by the primary language listed on GitHub.",
    caseLink: "Technical project: LLMs and agents",
    name: "Pedro Colavite Conilho",
  },
} as const;

export default function ProjectsContent({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const isPt = locale === "pt";
  const homeHref = isPt ? "/" : "/en";
  const languageHref = isPt ? "/en/projects" : "/projetos";
  const caseHref = isPt ? "/projetos/hermes" : "/en/projects/hermes";

  return (
    <main className="catalog-page" lang={isPt ? "pt-BR" : "en"}>
      <div className="catalog-shell">
        <nav className="catalog-nav" aria-label={text.navLabel}>
          <Link href={homeHref}>Pedro<span>.</span></Link>
          <div className="catalog-nav-actions">
            <Link href={`${homeHref}#projetos`}>{text.back}</Link>
            <LanguageSwitch locale={locale} href={languageHref} />
          </div>
        </nav>

        <header className="catalog-hero">
          <div>
            <p className="catalog-kicker">{text.kicker}</p>
            <h1>{text.title}</h1>
            <p className="catalog-intro">{text.intro}</p>
          </div>
          <div className="catalog-totals" aria-label={isPt ? "Quantidade de projetos" : "Project counts"}>
            <strong>{String(publicRepositories.length).padStart(2, "0")}</strong>
            <span>{text.ownRepositories}</span>
            <strong>{String(collaborations.length).padStart(2, "0")}</strong>
            <span>{text.collaborationCount}</span>
          </div>
        </header>

        <section className="catalog-section" aria-labelledby="catalog-title">
          <div className="catalog-section-heading">
            <h2 id="catalog-title">{text.sectionTitle}</h2>
            <p>{text.sectionIntro}</p>
          </div>
          <ProjectArchive locale={locale} />
        </section>

        <footer className="catalog-footer">
          <span>{text.name}</span>
          <Link href={caseHref}>{text.caseLink} ↗</Link>
        </footer>
      </div>
    </main>
  );
}
