"use client";

import { useMemo, useState } from "react";
import { collaborations, publicRepositories } from "./data/github-projects";

export default function ProjectArchive() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("Todos");
  const languages = useMemo(
    () => Array.from(new Set(publicRepositories.map((project) => project.language))).sort((a, b) => a.localeCompare(b, "pt-BR")),
    [],
  );
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("pt-BR");
    return publicRepositories.filter((project) => {
      const matchesLanguage = language === "Todos" || project.language === language;
      const haystack = `${project.name} ${project.language} ${project.category} ${project.summary}`.toLocaleLowerCase("pt-BR");
      return matchesLanguage && (!normalized || haystack.includes(normalized));
    });
  }, [language, query]);

  return (
    <>
      <div className="catalog-toolbar" aria-label="Filtros dos repositórios">
        <div className="catalog-search-field">
          <label htmlFor="repo-search">Buscar no catálogo</label>
          <input
            id="repo-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Nome, tecnologia ou assunto"
          />
        </div>
        <div className="catalog-select-field">
          <label htmlFor="repo-language">Linguagem</label>
          <select id="repo-language" value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="Todos">Todas</option>
            {languages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        {(query || language !== "Todos") && (
          <button className="catalog-clear" type="button" onClick={() => { setQuery(""); setLanguage("Todos"); }}>
            Limpar filtros
          </button>
        )}
      </div>

      <p className="catalog-count" aria-live="polite">
        Exibindo <strong>{filtered.length}</strong> de <strong>{publicRepositories.length}</strong> repositórios públicos próprios
      </p>

      {filtered.length > 0 ? (
        <div className="catalog-grid">
          {filtered.map((project) => (
            <article className="catalog-item" key={project.name}>
              <div className="catalog-item-topline">
                <span>{project.category}</span>
                <span>{project.language}</span>
              </div>
              <h2><a href={project.url} target="_blank" rel="noreferrer">{project.name}<span aria-hidden="true"> ↗</span></a></h2>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalog-empty" role="status">
          <h2>Nenhum repositório corresponde a esses filtros.</h2>
          <p>Tente outro nome, assunto ou linguagem.</p>
          <button className="catalog-clear" type="button" onClick={() => { setQuery(""); setLanguage("Todos"); }}>
            Limpar filtros
          </button>
        </div>
      )}

      <section className="collaboration-section" aria-labelledby="collaboration-title">
        <h2 id="collaboration-title">Colaboração</h2>
        {collaborations.map((project) => (
          <article className="collaboration-item" key={project.name}>
            <div>
              <span className="collaboration-owner">Repositório de {project.owner} · {project.language}</span>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
            </div>
            <a href={project.url} target="_blank" rel="noreferrer">Ver repositório <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </section>

      <p className="catalog-note">
        O catálogo inclui os repositórios públicos próprios, sem forks. Projetos com código privado aparecem apenas quando podem ser descritos sem expor o repositório. O perfil README e projetos privados não são contados como repositórios deste arquivo.
      </p>
    </>
  );
}
