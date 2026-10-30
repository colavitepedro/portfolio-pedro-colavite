import Image from "next/image";
import Link from "next/link";
import LanguageSwitch, { type Locale } from "./LanguageSwitch";
import { publicRepositories } from "../data/github-projects";
import ProjectShowcase from "./ProjectShowcase";
import MobileNavigation from "./MobileNavigation";
import type { Project } from "./project-types";

const homeCopy = {
  pt: {
    home: "Pedro Colavite, início",
    primaryNav: "Navegação principal",
    mobileNav: "Navegação móvel",
    mobileMenu: "Menu",
    openMenu: "Abrir menu de navegação",
    aboutNav: "Sobre mim",
    experienceNav: "Experiência",
    projectsNav: "Projetos",
    aiNav: "IA e agentes",
    contactNav: "Contato",
    heroEyebrow: "PORTFÓLIO · DESENVOLVIMENTO DE SOFTWARE",
    heroTitle: "Oi, sou Pedro Colavite.",
    heroDescription: "Estudante de Sistemas de Informação no IFSP e estagiário na Compass UOL, com atuação em commerce e IA aplicada.",
    projectsButton: "Ver projetos",
    portraitAlt: "Pedro Colavite em um parque",
    portraitCaption: "Sistemas de Informação · IFSP",
    aboutTitle: "Sobre mim",
    aboutParagraphs: [
      "Sou estudante de Sistemas de Informação no IFSP e estagiário de desenvolvimento de software na Compass UOL. Trabalho com interfaces web, serviços e integrações, e participo de iniciativas de commerce.",
      "Também estudo aplicações de IA e LLMs. No portfólio, apresento projetos próprios e um projeto técnico que mostra como organizo tarefas assistidas por agentes, com foco em contexto, ferramentas e validação.",
    ],
    experienceTitle: "Experiência profissional",
    experienceAside: "Commerce · Desenvolvimento · Integrações",
    experienceRole: "Estagiário de Desenvolvimento de Software",
    experienceDate: "Outubro de 2026 até o presente",
    projectsTitle: "Projetos em destaque",
    projectsArchive: (count: number) => `Explorar ${count} repositórios públicos`,
    projectsFilterLabel: "Filtrar projetos",
    projectResultSingular: "projeto exibido",
    projectResultPlural: "projetos exibidos",
    filterAll: "Todos",
    filterWeb: "Web e commerce",
    filterAi: "IA aplicada",
    filterAcademic: "Acadêmicos e maker",
    technologiesTitle: "Tecnologias",
    educationTitle: "Formação",
    degree: "Bacharelado em Sistemas de Informação",
    campus: "Instituto Federal de São Paulo · Campus Votuporanga",
    expectedGraduation: "Conclusão prevista: dezembro de 2027",
    technicalDegrees: "Técnico em Química e Técnico em Farmácia",
    highSchool: "Etec Professor Armando José Farinazzo",
    completed: "Conclusão: 2023",
    contactTitle: "Contato",
    contactBody: "Estou aberto a conversas sobre oportunidades em desenvolvimento de software, aplicações web e IA aplicada.",
    contactEmail: "colavitepedro1@gmail.com",
    github: "GitHub",
    linkedin: "LinkedIn",
    repoLink: "Ver repositório",
    demoLink: "Abrir loja ao vivo",
    caseLink: "Ver detalhes técnicos do projeto",
    projectTags: "Tecnologias de",
    deblixAlt: "Diagrama de dados do Deblix com usuários, tópicos e respostas.",
    agentMap: "Pipeline de execução assistida por agentes",
    agentMapLabel: "Workflow com Hermes Agent",
    agentMapLead: "Contrato da tarefa: objetivo, restrições e aceite",
    agentMapNode1: "Contexto e skills",
    agentMapNode2: "Agentes e ferramentas",
    agentMapNode3: "Testes e revisão",
    agentMapSummary: "A conclusão depende do artefato verificado, não apenas do relato do agente.",
  },
  en: {
    home: "Pedro Colavite, home",
    primaryNav: "Main navigation",
    mobileNav: "Mobile navigation",
    mobileMenu: "Menu",
    openMenu: "Open navigation menu",
    aboutNav: "About me",
    experienceNav: "Experience",
    projectsNav: "Projects",
    aiNav: "AI and agents",
    contactNav: "Contact",
    heroEyebrow: "PORTFOLIO · SOFTWARE DEVELOPMENT",
    heroTitle: "Hi, I'm Pedro Colavite.",
    heroDescription: "Information Systems student at IFSP and intern at Compass UOL, contributing to commerce and applied AI initiatives.",
    projectsButton: "View projects",
    portraitAlt: "Pedro Colavite outdoors",
    portraitCaption: "Information Systems · IFSP",
    aboutTitle: "About me",
    aboutParagraphs: [
      "I study Information Systems at IFSP and work as a Software Development Intern at Compass UOL. I contribute to web interfaces, services, integrations, and commerce initiatives.",
      "I also explore applied AI and LLMs. This portfolio presents selected projects and a technical project showing how I organize agent-assisted tasks, with a focus on context, tools, and verification.",
    ],
    experienceTitle: "Experience",
    experienceAside: "Commerce · Development · Integrations",
    experienceRole: "Software Development Intern",
    experienceDate: "October 2026 - Present",
    projectsTitle: "Selected projects",
    projectsArchive: (count: number) => `Explore ${count} public repositories`,
    projectsFilterLabel: "Filter projects",
    projectResultSingular: "project shown",
    projectResultPlural: "projects shown",
    filterAll: "All",
    filterWeb: "Web and commerce",
    filterAi: "Applied AI",
    filterAcademic: "Academic and maker",
    technologiesTitle: "Technologies",
    educationTitle: "Education",
    degree: "B.S. in Information Systems",
    campus: "Federal Institute of São Paulo · Votuporanga Campus",
    expectedGraduation: "Expected graduation: December 2027",
    technicalDegrees: "Technical diplomas in Chemistry and Pharmacy",
    highSchool: "Etec Professor Armando José Farinazzo",
    completed: "Completed: 2023",
    contactTitle: "Contact",
    contactBody: "I am open to conversations about software development roles, web applications, and applied AI.",
    contactEmail: "colavitepedro1@gmail.com",
    github: "GitHub",
    linkedin: "LinkedIn",
    repoLink: "View source",
    demoLink: "Visit the live store",
    caseLink: "View project details",
    projectTags: "Technologies used in",
    deblixAlt: "Deblix data model showing users, topics, and replies.",
    agentMap: "Agent-assisted execution pipeline",
    agentMapLabel: "Hermes Agent workflow",
    agentMapLead: "Task contract: goal, constraints, and acceptance criteria",
    agentMapNode1: "Context and skills",
    agentMapNode2: "Agents and tools",
    agentMapNode3: "Tests and review",
    agentMapSummary: "Completion depends on a verified artifact, not only on an agent's report.",
  },
} as const;

function getProjects(locale: Locale): Project[] {
  const isPt = locale === "pt";

  return [
    {
      name: isPt ? "Orquestração de agentes com Hermes Agent" : "Agent orchestration with Hermes Agent",
      context: isPt ? "Projeto pessoal de engenharia de software assistida por LLMs" : "Personal project exploring LLM-assisted software workflows",
      description: isPt
        ? "Organizo tarefas assistidas por LLMs com objetivo e critérios claros, contexto pertinente, etapas delimitadas, ferramentas e validação. A página descreve meu workflow com Hermes Agent, sem reivindicar autoria do framework."
        : "I organize LLM-assisted tasks around clear goals, relevant context, bounded steps, tool use, and verification. The project documents my workflow with Hermes Agent, not authorship of the framework.",
      stack: ["Hermes Agent", "LLMs", isPt ? "Engenharia de contexto" : "Context engineering", isPt ? "Validação" : "Verification"],
      access: isPt ? "Projeto técnico" : "Technical project",
      category: "ai",
      detailsHref: isPt ? "/projetos/hermes" : "/en/projects/hermes",
      featured: true,
    },

    {
      name: "Deblix",
      context: isPt ? "Fórum web desenvolvido em projeto acadêmico" : "Forum built as an academic project",
      description: isPt
        ? "Fórum em Laravel com contas, tópicos, respostas, busca e filtros por categoria. Inclui upload de imagens e permissões de usuário e administrador."
        : "A Laravel forum with accounts, topics, replies, search, and category filters. It also includes image uploads and user/admin permissions.",
      stack: ["Laravel", "PHP", "Blade", "MySQL", "GitHub Actions"],
      access: isPt ? "Repositório público" : "Public repository",
      category: "web",
      href: "https://github.com/colavitepedro/Deblix",
      image: "/images/deblix-data-model.png",
      imageAlt: isPt ? homeCopy.pt.deblixAlt : homeCopy.en.deblixAlt,
    },
    {
      name: "Trezê Store",
      context: isPt ? "E-commerce de objetos impressos em 3D" : "E-commerce for 3D-printed objects",
      description: isPt
        ? "Loja criada para o desafio Commerce do bootcamp AI/R. Backend Express modular, catálogo desacoplado, fluxos de carrinho e pedidos e testes automatizados."
        : "Built for the AI/R Commerce bootcamp challenge. The project has a modular Express backend, a separate product catalog, cart and order flows, and automated tests.",
      stack: ["Node.js", "Express 5", "HTML/CSS/JS", "REST API", isPt ? "Testes" : "Automated tests"],
      access: isPt ? "Demo e repositório públicos" : "Public demo and source",
      category: "web",
      href: "https://github.com/colavitepedro/treze-store",
      liveHref: "https://treze-ecommerce.duckdns.org/",
      image: "/images/treze-store-home.png",
      imageAlt: isPt ? "Captura da página inicial da Trezê Store." : "Screenshot of the Trezê Store homepage.",
      imageCover: true,
    },
    {
      name: isPt ? "Projetos de extensão em web e IA" : "Web and AI outreach projects",
      context: isPt ? "Iniciativas acadêmicas" : "Academic outreach initiatives",
      description: isPt
        ? "Participei de duas iniciativas: desenvolvimento web com Python, Django e LLMs, incluindo palestra e minicurso; e introdução à IA aplicada, com palestra para cerca de 120 alunos técnicos."
        : "I joined two outreach initiatives: web development with Python, Django, and LLMs, including a lecture and short course; and an introduction to applied AI with a talk for about 120 technical students.",
      stack: ["Python", "Django", "LLMs", isPt ? "Extensão" : "Outreach"],
      access: isPt ? "Projeto acadêmico" : "Academic project",
      category: "ai",
    },
    {
      name: isPt ? "Robótica e projetos maker" : "Robotics and maker projects",
      context: isPt ? "TRIF 2024 e MakerBot IFSP 2024" : "TRIF 2024 and MakerBot IFSP 2024",
      description: isPt
        ? "Participação em desafios de seguidor de linha e sumô autônomo e em atividade maker com prototipagem e trabalho em equipe."
        : "Took part in line-following and autonomous-sumo challenges and a maker project involving prototyping and teamwork.",
      stack: ["Robótica", "Prototipagem", "Impressão 3D"],
      access: isPt ? "Atividades acadêmicas" : "Academic activities",
      category: "academic",
    },
  ];
}

const experienceByLocale = {
  pt: [
    "Participação em iniciativas de commerce e workflows de desenvolvimento, atuando em funcionalidades de front-end, back-end e integração entre serviços.",
    "Implementação de interfaces e serviços com JavaScript, TypeScript, React, Next.js e Node.js, incluindo integração com APIs.",
    "Atividades com AWS EC2 e S3; contato com RDS, IAM, Lambda e CloudWatch em contextos de aplicação e infraestrutura.",
    "Exploração de casos de uso de IA aplicada ao commerce na trilha AI/R.",
  ],
  en: [
    "Contribute to commerce initiatives and development workflows across frontend, backend, and service integration.",
    "Implement interfaces and services with JavaScript, TypeScript, React, Next.js, and Node.js, including API integrations.",
    "Work with AWS EC2 and S3, with exposure to RDS, IAM, Lambda, and CloudWatch in application and infrastructure contexts.",
    "Explore applied AI use cases for commerce in the AI/R track.",
  ],
};

const skillGroupsByLocale = {
  pt: [
    { title: "Desenvolvimento", items: "JavaScript, TypeScript, Python, PHP, Java, React, Next.js, Node.js, Laravel e Django" },
    { title: "Dados e back-end", items: "PostgreSQL, MySQL, Supabase, modelagem de dados, autenticação e consultas SQL" },
    { title: "IA aplicada", items: "LLMs, engenharia de contexto, uso de ferramentas, orquestração de agentes e validação de saídas" },
    { title: "Cloud e entrega", items: "AWS EC2 e S3, Git, GitHub Actions, testes automatizados e validação de build" },
    { title: "Maker e robótica", items: "ESP32, Arduino Uno, robótica básica, impressão 3D e modelagem 3D" },
  ],
  en: [
    { title: "Development", items: "JavaScript, TypeScript, Python, PHP, Java, React, Next.js, Node.js, Laravel, and Django" },
    { title: "Data and backend", items: "PostgreSQL, MySQL, Supabase, data modeling, authentication, and SQL" },
    { title: "Applied AI", items: "LLMs, context engineering, tool use, agent orchestration, and output verification" },
    { title: "Cloud and delivery", items: "AWS EC2 and S3, Git, GitHub Actions, automated tests, and build validation" },
    { title: "Maker and robotics", items: "ESP32, Arduino Uno, basic robotics, 3D printing, and 3D modeling" },
  ],
};

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}<span aria-hidden="true"> ↗</span>
    </a>
  );
}

export default function HomeContent({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const projects = getProjects(locale);
  const experience = experienceByLocale[locale];
  const skillGroups = skillGroupsByLocale[locale];
  const catalogHref = locale === "pt" ? "/projetos" : "/en/projects";
  const isPortuguese = locale === "pt";

  return (
    <div lang={isPortuguese ? "pt-BR" : "en"}>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label={copy.home}>
          Pedro<span>.</span>
        </a>
        <div className="header-controls">
          <nav className="desktop-nav" aria-label={copy.primaryNav}>
            <a href="#sobre">{copy.aboutNav}</a>
            <a href="#experiencia">{copy.experienceNav}</a>
            <a href="#projetos">{copy.projectsNav}</a>
            <Link className="nav-ai" href={isPortuguese ? "/projetos/hermes" : "/en/projects/hermes"}>{copy.aiNav}</Link>
            <a className="nav-contact" href="#contato">{copy.contactNav} <span aria-hidden="true">↗</span></a>
          </nav>
          <LanguageSwitch locale={locale} href={isPortuguese ? "/en" : "/"} />
          <MobileNavigation
            menu={copy.mobileMenu}
            openMenu={copy.openMenu}
            navLabel={copy.mobileNav}
            about={copy.aboutNav}
            experience={copy.experienceNav}
            projects={copy.projectsNav}
            ai={copy.aiNav}
            aiHref={isPortuguese ? "/projetos/hermes" : "/en/projects/hermes"}
            contact={copy.contactNav}
          />
        </div>
      </header>

      <main id="inicio">
        <section className="hero page-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-eyebrow"><span className="accent-mark" /> {copy.heroEyebrow}</p>
            <h1 id="hero-title">{copy.heroTitle}</h1>
            <p className="hero-description">{copy.heroDescription}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">{copy.projectsButton}</a>
            </div>
          </div>
          <figure className="portrait-frame">
            <Image
              src="/images/pedro-github-avatar.jpg"
              alt={copy.portraitAlt}
              width={460}
              height={460}
              priority
              sizes="(max-width: 760px) 70vw, 360px"
            />
            <figcaption><span>Pedro Colavite Conilho</span><span>{copy.portraitCaption}</span></figcaption>
          </figure>
        </section>

        <section className="intro-section page-shell" id="sobre" aria-labelledby="about-title">
          <div className="section-heading"><h2 id="about-title">{copy.aboutTitle}</h2></div>
          <div className="intro-copy">
            {copy.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section className="experience-section page-shell" id="experiencia" aria-labelledby="experience-title">
          <div className="section-heading section-heading-row">
            <div><h2 id="experience-title">{copy.experienceTitle}</h2></div>
            <p className="section-aside">{copy.experienceAside}</p>
          </div>
          <article className="experience-entry">
            <div className="experience-meta">
              <h3>Compass UOL <span>(AI/R)</span></h3>
              <p>{copy.experienceRole}</p>
            </div>
            <div className="experience-detail">
              <p className="experience-date">{copy.experienceDate}</p>
              <ul>{experience.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </article>
        </section>

        <section className="projects-section page-shell" id="projetos" aria-labelledby="projects-title">
          <div className="section-heading section-heading-row">
            <div><h2 id="projects-title">{copy.projectsTitle}</h2></div>
            <Link className="catalog-link" href={catalogHref}>{copy.projectsArchive(publicRepositories.length)} <span aria-hidden="true">↗</span></Link>
          </div>
          <ProjectShowcase
            projects={projects}
            copy={{
              label: copy.projectsFilterLabel,
              resultSingular: copy.projectResultSingular,
              resultPlural: copy.projectResultPlural,
              all: copy.filterAll,
              web: copy.filterWeb,
              ai: copy.filterAi,
              academic: copy.filterAcademic,
              projectTags: copy.projectTags,
              repoLink: copy.repoLink,
              demoLink: copy.demoLink,
              caseLink: copy.caseLink,
              agentMap: copy.agentMap,
              agentMapLabel: copy.agentMapLabel,
              agentMapLead: copy.agentMapLead,
              agentMapNode1: copy.agentMapNode1,
              agentMapNode2: copy.agentMapNode2,
              agentMapNode3: copy.agentMapNode3,
              agentMapSummary: copy.agentMapSummary,
            }}
          />
        </section>

        <section className="skills-section page-shell" aria-labelledby="skills-title">
          <div className="section-heading"><h2 id="skills-title">{copy.technologiesTitle}</h2></div>
          <div className="skills-list">
            {skillGroups.map((group) => (
              <div className="skill-row" key={group.title}>
                <h3>{group.title}</h3><p>{group.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="education-section page-shell" aria-labelledby="education-title">
          <div className="section-heading"><h2 id="education-title">{copy.educationTitle}</h2></div>
          <div className="education-list">
            <article>
              <h3>{copy.degree}</h3>
              <p>{copy.campus}</p>
              <span>{copy.expectedGraduation}</span>
            </article>
            <article>
              <h3>{copy.technicalDegrees}</h3>
              <p>{copy.highSchool}</p>
              <span>{copy.completed}</span>
            </article>
          </div>
        </section>

        <section className="contact-section page-shell" id="contato" aria-labelledby="contact-title">
          <div><h2 id="contact-title">{copy.contactTitle}</h2><p>{copy.contactBody}</p></div>
          <a className="contact-email" href="mailto:colavitepedro1@gmail.com">{copy.contactEmail} <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer page-shell">
        <span>Pedro Colavite Conilho</span>
        <div>
          <ExternalLink href="https://github.com/colavitepedro">{copy.github}</ExternalLink>
          <ExternalLink href="https://www.linkedin.com/in/pedro-colavite-conilho/">{copy.linkedin}</ExternalLink>
        </div>
      </footer>
    </div>
  );
}
