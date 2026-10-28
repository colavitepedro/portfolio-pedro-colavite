import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { publicRepositories } from "./data/github-projects";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
};

const projects = [
  {
    name: "Agentes de IA e automação",
    context: "Ambiente pessoal de desenvolvimento em nuvem",
    description:
      "Arquitetura de trabalho com agentes, responsabilidades separadas, tarefas delegadas e verificação baseada em evidências.",
    stack: ["Hermes Agent", "Agentes", "Orquestração", "Automação"],
    featured: true,
    access: "Projeto pessoal",
    detailsHref: "/projetos/hermes",
  },
  {
    name: "CoVet Platform",
    context: "Gestão veterinária multi-clínica",
    description:
      "Plataforma com isolamento de dados por clínica, controle de acesso por função, convites e módulos operacionais para a rotina veterinária.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    access: "Código-fonte privado",
    detailsHref: undefined,
  },
  {
    name: "ClassOps",
    context: "Gestão acadêmica e de laboratórios",
    description:
      "Aplicação web para apoiar a organização de laboratórios e aulas, com autenticação e controle de acesso.",
    stack: ["Next.js", "TypeScript", "Supabase", "Vercel"],
    access: "Código-fonte privado",
    detailsHref: undefined,
  },
  {
    name: "Deblix",
    context: "Fórum web desenvolvido em projeto acadêmico",
    description:
      "Fórum com contas e perfis, tópicos, respostas, categorias, busca, upload de imagens e permissões para usuários e administradores.",
    stack: ["Laravel", "PHP", "Blade", "MySQL", "GitHub Actions"],
    access: "Repositório público",
    href: "https://github.com/colavitepedro/Deblix",
    image: "/images/deblix-data-model.png",
    detailsHref: undefined,
  },
  {
    name: "Projetos de extensão em web e IA",
    context: "Iniciativas de desenvolvimento e divulgação acadêmica",
    description:
      "Participei de duas iniciativas: desenvolvimento web com Python, Django e LLMs, incluindo palestra e minicurso para alunos técnicos e de pós-graduação; e introdução à IA aplicada, com palestra para cerca de 120 alunos técnicos.",
    stack: ["Python", "Django", "LLMs", "Documentação"],
    access: "Projeto de extensão",
    detailsHref: undefined,
  },
];

const experience = [
  "Colaboração em iniciativas de commerce e workflows de desenvolvimento, com atividades de front-end, back-end e integrações.",
  "Desenvolvimento web com JavaScript, TypeScript, React, Next.js e Node.js, conectando interfaces a serviços e APIs.",
  "Contato com AWS EC2 e S3 e familiaridade com RDS, IAM, Lambda e CloudWatch.",
  "Participação em atividades de exploração de IA aplicada a cenários de e-commerce.",
];

const skillGroups = [
  {
    title: "Desenvolvimento",
    items: "JavaScript, TypeScript, Python, PHP, Java, React, Next.js, Node.js, Laravel e Django",
  },
  {
    title: "Dados e back-end",
    items: "PostgreSQL, MySQL, Supabase, modelagem de dados, autenticação e consultas SQL",
  },
  {
    title: "IA e automação",
    items: "LLMs, aplicações acadêmicas, Python e orquestração de agentes com Hermes Agent",
  },
  {
    title: "Cloud e entrega",
    items: "AWS, Git, GitHub Actions, Vercel, testes e validação de build",
  },
  {
    title: "Maker e robótica",
    items: "ESP32, Arduino Uno, robótica básica, impressão 3D e modelagem 3D",
  },
];

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Pedro Colavite, início">
          PC<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#experiencia">Experiência</a>
          <a href="#projetos">Projetos</a>
          <a className="nav-contact" href="#contato">Contato <span aria-hidden="true">↗</span></a>
        </nav>
        <details className="mobile-menu">
          <summary aria-label="Abrir menu de navegação">Menu</summary>
          <nav aria-label="Navegação móvel">
            <a href="#sobre">Sobre</a>
            <a href="#experiencia">Experiência</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato">Contato</a>
          </nav>
        </details>
      </header>

      <main id="inicio">
        <section className="hero page-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span className="accent-mark" /> ESTÁGIO EM DESENVOLVIMENTO · AI/R</p>
            <h1 id="hero-title">Desenvolvimento de software</h1>
            <p className="hero-description">
              Sou estudante de Sistemas de Informação no IFSP e estagiário de desenvolvimento na Compass UOL, na AI/R.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">Projetos selecionados</a>
              <a className="button button-secondary" href="mailto:colavitepedro1@gmail.com">Falar comigo</a>
            </div>

          </div>
          <figure className="portrait-frame">
            <Image
              src="/images/pedro-github-avatar.jpg"
              alt="Pedro Colavite em um parque"
              width={460}
              height={460}
              priority
              sizes="(max-width: 760px) 70vw, 360px"
            />
            <figcaption><span>Pedro Colavite Conilho</span><span>Sistemas de Informação · IFSP</span></figcaption>
          </figure>
        </section>

        <section className="intro-section page-shell" id="sobre" aria-labelledby="about-title">
          <div className="section-heading">
            <h2 id="about-title">Web, cloud e IA</h2>
          </div>
          <div className="intro-copy">
            <p>
              Minha experiência passa por desenvolvimento web, integrações e infraestrutura. Gosto de acompanhar o trabalho de ponta a ponta, da modelagem à validação.
            </p>
            <p>
              Tenho explorado LLMs e sistemas baseados em agentes. Em um ambiente pessoal de desenvolvimento, organizo perfis, contexto e rotinas para acompanhar tarefas com critérios verificáveis.
            </p>
          </div>
        </section>

        <section className="experience-section page-shell" id="experiencia" aria-labelledby="experience-title">
          <div className="section-heading section-heading-row">
            <div>
              <h2 id="experience-title">Experiência profissional</h2>
            </div>
            <p className="section-aside">Commerce · Desenvolvimento · Integrações</p>
          </div>
          <article className="experience-entry">
            <div className="experience-meta">
              <h3>Compass UOL <span>(AI/R)</span></h3>
              <p>Estagiário de Desenvolvimento de Software</p>
            </div>
            <div className="experience-detail">
              <p className="experience-date">Outubro de 2026 até o presente</p>
              <ul>
                {experience.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </article>
        </section>

        <section className="projects-section page-shell" id="projetos" aria-labelledby="projects-title">
          <div className="section-heading section-heading-row">
            <div>
              <h2 id="projects-title">Projetos selecionados</h2>
            </div>
            <Link className="catalog-link" href="/projetos">Ver os {publicRepositories.length} repositórios públicos <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project-card${project.featured ? " project-featured" : ""}`} key={project.name}>
                {project.image && (
                  <a className="project-image" href={project.image} target="_blank" rel="noreferrer">
                    <Image src={project.image} alt="Diagrama do Deblix: users têm relações de um para muitos com topicos e respostas; cada tópico tem várias respostas." width={1400} height={850} sizes="(max-width: 760px) 90vw, 44vw" />
                  </a>
                )}
                <div className="project-content">
                  <div className="project-topline"><span>{project.access}</span></div>
                  <p className="project-context">{project.context}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="tag-list" aria-label={`Tecnologias de ${project.name}`}>
                    {project.stack.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  {project.href && <ExternalLink href={project.href}>Ver repositório</ExternalLink>}
                  {project.detailsHref && <Link href={project.detailsHref}>Ver arquitetura e operação</Link>}
                </div>
                {project.featured && (
                  <div className="agent-map" aria-label="Fluxo de trabalho do projeto: agentes, ferramentas, tarefas e auditoria">
                    <div className="agent-map-label">Arquitetura de trabalho</div>
                    <div className="agent-node agent-node-main">Agentes especializados</div>
                    <div className="agent-connectors"><span>↓</span><span>↓</span><span>↓</span></div>
                    <div className="agent-node-row">
                      <span className="agent-node">Ferramentas</span>
                      <span className="agent-node">Fluxos</span>
                      <span className="agent-node">Auditoria</span>
                    </div>
                    <p>Perfis, skills e evidências organizados para cada tarefa.</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section page-shell" aria-labelledby="skills-title">
          <div className="section-heading">

            <h2 id="skills-title">Tecnologias</h2>
          </div>
          <div className="skills-list">
            {skillGroups.map((group) => (
              <div className="skill-row" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="education-section page-shell" aria-labelledby="education-title">
          <div className="section-heading">

            <h2 id="education-title">Formação</h2>
          </div>
          <div className="education-list">
            <article>
              <h3>Bacharelado em Sistemas de Informação</h3>
              <p>Instituto Federal de São Paulo · Campus Votuporanga</p>
              <span>Conclusão prevista: dezembro de 2027</span>
            </article>
            <article>
              <h3>Técnico em Química e Técnico em Farmácia</h3>
              <p>Etec Professor Armando José Farinazzo</p>
              <span>Conclusão: 2023</span>
            </article>
          </div>
        </section>

        <section className="contact-section page-shell" id="contato" aria-labelledby="contact-title">
          <div>

            <h2 id="contact-title">Contato</h2>
            <p>Estou aberto a oportunidades de estágio e a conversas sobre desenvolvimento de software e IA aplicada.</p>
          </div>
          <a className="contact-email" href="mailto:colavitepedro1@gmail.com">colavitepedro1@gmail.com <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer page-shell">
        <span>Pedro Colavite Conilho</span>
        <div>
          <ExternalLink href="https://github.com/colavitepedro">GitHub</ExternalLink>
          <ExternalLink href="https://www.linkedin.com/in/pedro-colavite-conilho/">LinkedIn</ExternalLink>
        </div>
      </footer>
    </>
  );
}
