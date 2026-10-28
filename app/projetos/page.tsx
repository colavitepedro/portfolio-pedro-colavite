import type { Metadata } from "next";
import Link from "next/link";
import ProjectArchive from "../ProjectArchive";
import { collaborations, publicRepositories } from "../data/github-projects";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Projetos e repositórios | Pedro Colavite";
const description = "Arquivo pesquisável dos repositórios públicos de Pedro Colavite, com projetos de desenvolvimento web, mobile, commerce e atividades acadêmicas.";

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: "/projetos" } } : {}),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title,
    description,
    siteName: "Pedro Colavite Conilho",
    images: [{ url: "https://avatars.githubusercontent.com/u/168492176?v=4", width: 460, height: 460, alt: "Pedro Colavite Conilho" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://avatars.githubusercontent.com/u/168492176?v=4"],
  },
};

export default function ProjectsPage() {
  return (
    <main className="catalog-page">
      <div className="catalog-shell">
        <nav className="catalog-nav" aria-label="Navegação do catálogo">
          <Link href="/">PC<span>.</span></Link>
          <Link href="/#projetos">Voltar aos destaques</Link>
        </nav>

        <header className="catalog-hero">
          <div>
            <p className="catalog-kicker">Arquivo de projetos · snapshot 28/10/2026</p>
            <h1>Projetos e repositórios</h1>
            <p className="catalog-intro">
              Código público em web, mobile, commerce e projetos acadêmicos. Pesquise por nome, assunto ou linguagem.
            </p>
          </div>
          <div className="catalog-totals" aria-label="Quantidade de repositórios no arquivo">
            <strong>{String(publicRepositories.length).padStart(2, "0")}</strong>
            <span>repositórios públicos próprios</span>
            <strong>{String(collaborations.length).padStart(2, "0")}</strong>
            <span>colaboração identificada</span>
          </div>
        </header>

        <section className="catalog-section" aria-labelledby="catalog-title">
          <div className="catalog-section-heading">
            <h2 id="catalog-title">Repositórios</h2>
            <p>Pesquise pelo nome, tecnologia ou assunto; o filtro usa a linguagem principal indicada pelo GitHub.</p>
          </div>
          <ProjectArchive />
        </section>

        <footer className="catalog-footer">
          <span>Pedro Colavite Conilho</span>
          <Link href="/projetos/hermes">Estudo de caso Hermes Agent ↗</Link>
        </footer>
      </div>
    </main>
  );
}
