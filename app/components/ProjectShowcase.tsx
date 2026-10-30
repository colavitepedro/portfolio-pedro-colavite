"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Project } from "./project-types";

export type ProjectFilterCopy = {
  label: string;
  resultSingular: string;
  resultPlural: string;
  all: string;
  web: string;
  ai: string;
  academic: string;
  projectTags: string;
  repoLink: string;
  demoLink: string;
  caseLink: string;
  agentMap: string;
  agentMapLabel: string;
  agentMapLead: string;
  agentMapNode1: string;
  agentMapNode2: string;
  agentMapNode3: string;
  agentMapSummary: string;
};

type Filter = "all" | Project["category"];

export default function ProjectShowcase({
  projects,
  copy,
}: {
  projects: Project[];
  copy: ProjectFilterCopy;
}) {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: copy.all },
    { id: "web", label: copy.web },
    { id: "ai", label: copy.ai },
    { id: "academic", label: copy.academic },
  ];
  const visibleProjects = useMemo(
    () => projects.filter((project) => activeFilter === "all" || project.category === activeFilter),
    [activeFilter, projects],
  );

  return (
    <>
      <div className="project-filters" role="group" aria-label={copy.label}>
        {filters.map((filter) => (
          <button
            type="button"
            key={filter.id}
            aria-pressed={activeFilter === filter.id}
            aria-controls="project-results"
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <p className="project-result-count" role="status" aria-live="polite">
        {visibleProjects.length} {visibleProjects.length === 1 ? copy.resultSingular : copy.resultPlural}
      </p>
      <div className="project-list" id="project-results">
        {visibleProjects.map((project) => (
          <article className={`project-card${project.featured ? " project-featured" : ""}`} key={project.name}>
            {project.image && (
              <div className={`project-image${project.imageCover ? " project-image-cover" : ""}`}>
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? project.name}
                  width={project.imageCover ? 1440 : 1400}
                  height={project.imageCover ? 1000 : 850}
                  sizes="(max-width: 760px) 90vw, 44vw"
                />
              </div>
            )}
            <div className="project-content">
              <div className="project-topline"><span>{project.access}</span></div>
              <p className="project-context">{project.context}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="tag-list" aria-label={`${copy.projectTags} ${project.name}`}>
                {project.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {(project.liveHref || project.href || project.detailsHref) && (
                <div className="project-links">
                  {project.liveHref && <a href={project.liveHref} target="_blank" rel="noreferrer">{copy.demoLink} <span aria-hidden="true">↗</span></a>}
                  {project.href && <a href={project.href} target="_blank" rel="noreferrer">{copy.repoLink} <span aria-hidden="true">↗</span></a>}
                  {project.detailsHref && <a href={project.detailsHref}>{copy.caseLink}</a>}
                </div>
              )}
            </div>
            {project.featured && (
              <div className="agent-map" role="img" aria-label={copy.agentMap}>
                <div className="agent-map-label">{copy.agentMapLabel}</div>
                <div className="agent-node agent-node-main">{copy.agentMapLead}</div>
                <div className="agent-connectors"><span>↓</span><span>↓</span><span>↓</span></div>
                <div className="agent-node-row">
                  <span className="agent-node">{copy.agentMapNode1}</span>
                  <span className="agent-node">{copy.agentMapNode2}</span>
                  <span className="agent-node">{copy.agentMapNode3}</span>
                </div>
                <p>{copy.agentMapSummary}</p>
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
