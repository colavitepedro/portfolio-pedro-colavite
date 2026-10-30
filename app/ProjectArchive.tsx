"use client";

import { useMemo, useState } from "react";
import { collaborations, publicRepositories } from "./data/github-projects";
import type { Locale } from "./components/LanguageSwitch";

const copy = {
  pt: {
    searchLabel: "Buscar no catálogo",
    searchPlaceholder: "Nome, tecnologia ou assunto",
    languageLabel: "Linguagem",
    allLanguages: "Todas",
    clear: "Limpar filtros",
    showing: "Exibindo",
    of: "de",
    ownRepositories: "repositórios públicos próprios",
    emptyTitle: "Nenhum repositório corresponde a esses filtros.",
    emptyBody: "Tente outro nome, assunto ou linguagem.",
    collaboration: "Colaboração",
    repository: "Ver repositório",
    liveDemo: "Demonstração ao vivo",
    repoBy: "Repositório de",
    note: "O catálogo lista repositórios públicos próprios, sem forks. Projetos com código privado aparecem apenas quando podem ser descritos sem expor o repositório. O perfil README e projetos privados não entram na contagem.",
  },
  en: {
    searchLabel: "Search the archive",
    searchPlaceholder: "Name, technology, or topic",
    languageLabel: "Language",
    allLanguages: "All",
    clear: "Clear filters",
    showing: "Showing",
    of: "of",
    ownRepositories: "public repositories owned by Pedro",
    emptyTitle: "No repositories match these filters.",
    emptyBody: "Try another name, topic, or language.",
    collaboration: "Collaboration",
    repository: "View repository",
    liveDemo: "Live demo",
    repoBy: "Repository by",
    note: "This archive lists public repositories owned by Pedro, excluding forks. Private-source projects appear on the portfolio only when they can be described without exposing their code. The profile README and private repositories are not included in the count.",
  },
} as const;

export default function ProjectArchive({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const labels = copy[locale];
  const languages = useMemo(
    () => Array.from(new Set(publicRepositories.map((project) => project.language))).sort((a, b) => a.localeCompare(b, locale === "pt" ? "pt-BR" : "en")),
    [locale],
  );
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(locale === "pt" ? "pt-BR" : "en");
    return publicRepositories.filter((project) => {
      const matchesLanguage = language === "all" || project.language === language;
      const haystack = `${project.name} ${(project.searchAliases ?? []).join(" ")} ${project.language} ${project.category} ${project.categoryEn} ${project.summary} ${project.summaryEn}`.toLocaleLowerCase(locale === "pt" ? "pt-BR" : "en");
      return matchesLanguage && (!normalized || haystack.includes(normalized));
    });
  }, [language, locale, query]);

  return (
    <>
      <div className="catalog-toolbar">
        <div className="catalog-search-field">
          <label htmlFor="repo-search">{labels.searchLabel}</label>
          <input
            id="repo-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.searchPlaceholder}
          />
        </div>
        <div className="catalog-select-field">
          <label htmlFor="repo-language">{labels.languageLabel}</label>
          <select id="repo-language" value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="all">{labels.allLanguages}</option>
            {languages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        {(query || language !== "all") && (
          <button className="catalog-clear" type="button" onClick={() => { setQuery(""); setLanguage("all"); }}>
            {labels.clear}
          </button>
        )}
      </div>

      <p className="catalog-count" aria-live="polite">
        {labels.showing} <strong>{filtered.length}</strong> {labels.of} <strong>{publicRepositories.length}</strong> {labels.ownRepositories}
      </p>

      {filtered.length > 0 ? (
        <div className="catalog-grid">
          {filtered.map((project) => (
            <article className="catalog-item" key={project.name}>
              <div className="catalog-item-topline">
                <span>{locale === "pt" ? project.category : project.categoryEn}</span>
                <span>{project.language}</span>
              </div>
              <h2><a href={project.url} target="_blank" rel="noreferrer">{project.name}<span aria-hidden="true"> ↗</span></a></h2>
              <p>{locale === "pt" ? project.summary : project.summaryEn}</p>
              {project.demoUrl && <a className="catalog-demo-link" href={project.demoUrl} target="_blank" rel="noreferrer">{labels.liveDemo} <span aria-hidden="true">↗</span></a>}
            </article>
          ))}
        </div>
      ) : (
        <div className="catalog-empty" role="status">
          <h2>{labels.emptyTitle}</h2>
          <p>{labels.emptyBody}</p>
          <button className="catalog-clear" type="button" onClick={() => { setQuery(""); setLanguage("all"); }}>
            {labels.clear}
          </button>
        </div>
      )}

      <section className="collaboration-section" aria-labelledby="collaboration-title">
        <h2 id="collaboration-title">{labels.collaboration}</h2>
        {collaborations.map((project) => (
          <article className="collaboration-item" key={project.name}>
            <div>
              <span className="collaboration-owner">{labels.repoBy} {project.owner} · {project.language}</span>
              <h3>{project.name}</h3>
              <p>{locale === "pt" ? project.summary : project.summaryEn}</p>
            </div>
            <a href={project.url} target="_blank" rel="noreferrer">{labels.repository} <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </section>

      <p className="catalog-note">
        {labels.note}
      </p>
    </>
  );
}
