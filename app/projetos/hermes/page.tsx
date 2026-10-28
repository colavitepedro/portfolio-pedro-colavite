import type { Metadata } from "next";
import Link from "next/link";

const styles = {
  casePage: "casePage",
  shell: "shell",
  caseNav: "caseNav",
  caseHero: "caseHero",
  kicker: "kicker",
  lead: "lead",
  stats: "stats",
  stat: "stat",
  section: "section",
  sectionHeading: "sectionHeading",
  architecture: "architecture",
  architectureBoundary: "architectureBoundary",
  boundaryLabel: "boundaryLabel",
  layerGrid: "layerGrid",
  layerCard: "layerCard",
  layerIndex: "layerIndex",
  flowBar: "flowBar",
  diagramCaption: "diagramCaption",
  componentGrid: "componentGrid",

  workflow: "workflow",
  workflowNote: "workflowNote",
  scopePanel: "scopePanel",
  scopeSummary: "scopeSummary",
  scopeLabel: "scopeLabel",
  scopeDetails: "scopeDetails",
  boundaries: "boundaries",
  referenceSection: "referenceSection",
  referenceLinks: "referenceLinks",
  caseFooter: "caseFooter",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const caseTitle = "Hermes Agent: arquitetura de trabalho | Pedro Colavite";
const caseDescription = "Estudo de caso sobre organização de tarefas com agentes, contexto selecionado, execução delegada e validação baseada em evidências.";

export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: "/projetos/hermes" } } : {}),
  title: caseTitle,
  description: caseDescription,
  openGraph: {
    type: "article",
    locale: "pt_BR",
    title: caseTitle,
    description: caseDescription,
    siteName: "Pedro Colavite Conilho",
    images: [{ url: "https://avatars.githubusercontent.com/u/168492176?v=4", width: 460, height: 460, alt: "Pedro Colavite Conilho" }],
  },
  twitter: {
    card: "summary_large_image",
    title: caseTitle,
    description: caseDescription,
    images: ["https://avatars.githubusercontent.com/u/168492176?v=4"],
  },
};

const components = [
  {
    layer: "Entrada",
    title: "Interfaces de trabalho",
    body: "Uma solicitação é organizada antes da execução para separar o objetivo, as restrições e o resultado esperado.",
  },
  {
    layer: "Contexto",
    title: "Roteamento e contexto",
    body: "A camada seleciona as instruções e informações pertinentes à tarefa, preservando a separação entre contexto de trabalho e execução.",
  },
  {
    layer: "Coordenação",
    title: "Coordenação de tarefas",
    body: "O agente coordenador interpreta o pedido, define critérios verificáveis e divide etapas quando isso reduz dependências.",
  },
  {
    layer: "Execução",
    title: "Execução delegada",
    body: "Papéis especializados podem executar etapas separadas, com contexto e limites adequados ao trabalho solicitado.",
  },
  {
    layer: "Capacidades",
    title: "Skills e ferramentas",
    body: "Procedimentos reutilizáveis e ferramentas são selecionados conforme o objetivo; configurações e permissões específicas não são publicadas.",
  },
  {
    layer: "Estado e controle",
    title: "Tarefas e evidências",
    body: "O fluxo acompanha etapas, dependências e resultados para distinguir execução, verificação e aceite.",
  },
];

const workflow = [
  ["01", "Definir", "Objetivo, restrições e critérios de aceite."],
  ["02", "Preparar", "Selecionar contexto, procedimentos e ferramentas adequadas à tarefa."],
  ["03", "Executar", "Dividir etapas quando isso reduz dependências e ajuda a revisão."],
  ["04", "Verificar", "Testar, revisar alterações e distinguir evidência de hipótese."],
  ["05", "Entregar", "Associar artefato e resultado verificado à solicitação."],
];

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className={styles.stat}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export default function HermesCaseStudy() {
  return (
    <main className={styles.casePage}>
      <div className={styles.shell}>
        <nav className={styles.caseNav} aria-label="Navegação do estudo de caso">
          <Link href="/">← Voltar ao portfólio</Link>
          <span>Estudo técnico · arquitetura</span>
        </nav>

        <header className={styles.caseHero}>
          <p className={styles.kicker}>Estudo de caso técnico · orquestração de agentes</p>
          <h1>Hermes Agent: arquitetura de trabalho</h1>
          <p className={styles.lead}>
            Um fluxo de trabalho com responsabilidades separadas, tarefas delegadas, contexto selecionado e validação baseada em evidências.
          </p>
        </header>

        <section className={styles.stats} aria-label="Princípios da arquitetura">
          <Stat value="Coordenação" label="objetivos e critérios" />
          <Stat value="Delegação" label="etapas e contexto" />
          <Stat value="Estado" label="dependências e progresso" />
          <Stat value="Verificação" label="resultados e evidências" />
        </section>

        <section className={styles.section} aria-labelledby="architecture-title">
          <div className={styles.sectionHeading}>

            <h2 id="architecture-title">Arquitetura do ambiente</h2>
            <p>O desenho separa entrada, coordenação, execução, estado e verificação. É uma visão conceitual: não revela topologia, configuração ou estado operacional.</p>
          </div>

          <div className={styles.architecture} role="group" aria-label="Diagrama conceitual da arquitetura de trabalho com Hermes Agent">
            <div className={styles.architectureBoundary}>
              <div className={styles.boundaryLabel}>Ambiente pessoal de desenvolvimento</div>
              <div className={styles.layerGrid}>
                {components.map((component, index) => (
                  <article className={styles.layerCard} key={component.layer}>
                    <span className={styles.layerIndex}>0{index + 1} · {component.layer}</span>
                    <h3>{component.title}</h3>
                    <p>{component.body}</p>
                  </article>
                ))}
              </div>
              <div className={styles.flowBar}>
                <span>Solicitação</span><b aria-hidden="true">→</b>
                <span>Perfil e contexto</span><b aria-hidden="true">→</b>
                <span>Ferramentas e estado</span><b aria-hidden="true">→</b>
                <span>Artefato verificável</span>
              </div>
            </div>
            <p className={styles.diagramCaption}>
              Diagrama conceitual; infraestrutura, configuração, estado atual e conteúdo privado foram omitidos.
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="components-title">
          <div className={styles.sectionHeading}>

            <h2 id="components-title">Componentes e responsabilidades</h2>
          </div>
          <div className={styles.componentGrid}>
            <article>
              <h3>Orquestração</h3>
              <p>O Hermes Agent organiza o contexto da solicitação e conecta coordenação, capacidades selecionadas e estado do trabalho.</p>
            </article>
            <article>
              <h3>Coordenação e delegação</h3>
              <p>As etapas são distribuídas quando isso reduz dependências. A coordenação mantém o objetivo e os critérios de aceite da tarefa.</p>
            </article>
            <article>
              <h3>Skills e contexto</h3>
              <p>Procedimentos reutilizáveis e informações pertinentes são selecionados conforme o tipo de tarefa. Configurações e permissões específicas permanecem privadas.</p>
            </article>
            <article>
              <h3>Gestão de tarefas</h3>
              <p>O fluxo registra etapas, dependências e evidências para distinguir execução, revisão e aceite.</p>
            </article>
            <article>
              <h3>Ferramentas</h3>
              <p>As capacidades são escolhidas conforme a necessidade; a superfície de acesso e as integrações em uso não são publicadas.</p>
            </article>
            <article>
              <h3>Eficiência de contexto</h3>
              <p>Instruções, referências e histórico são organizados para manter informações relevantes, sem expor escolhas de implementação.</p>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="workflow-title">
          <div className={styles.sectionHeading}>

            <h2 id="workflow-title">Fluxo de trabalho</h2>
          </div>
          <ol className={styles.workflow}>
            {workflow.map(([number, title, body]) => (
              <li key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
          <p className={styles.workflowNote}>
            O registro de uma tarefa não substitui a revisão do artefato. A entrega deve ser conferida por meio dos testes e evidências adequados.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="controls-title">
          <div className={styles.sectionHeading}>

            <h2 id="controls-title">Privacidade e limites da publicação</h2>
            <p>Este estudo descreve uma arquitetura pessoal de desenvolvimento. Não é uma oferta de serviço, produto de produção ou SLA.</p>
          </div>
          <div className={styles.scopePanel}>
            <div className={styles.scopeSummary}>
              <span className={styles.scopeLabel}>Escopo publicado</span>
              <strong>Visão lógica, sem inventário operacional</strong>
              <p>O estudo apresenta conceitos de arquitetura e práticas de trabalho. Configurações, versões, integrações, estados e resultados internos não são publicados.</p>
            </div>
            <div className={styles.scopeDetails}>
              <div><strong>Privacidade</strong><span>Identificadores, conteúdo de sessões e configurações específicas foram omitidos.</span></div>
              <div><strong>Limites</strong><span>O estudo não representa um produto de produção, uma auditoria de segurança ou um SLA.</span></div>
              <div><strong>Validação</strong><span>Resultados de tarefas são associados a artefatos e verificações apropriadas.</span></div>
            </div>
          </div>
          <div className={styles.boundaries}>
            <article><h3>Escopo técnico</h3><p>Separação lógica entre coordenação, execução, estado do trabalho e verificação.</p></article>
            <article><h3>Conteúdo privado</h3><p>Credenciais, infraestrutura, regras específicas, sessões e dados de projetos privados não aparecem nesta publicação.</p></article>
            <article><h3>Critério de aceite</h3><p>Uma entrega precisa de artefato ou verificação correspondente; o registro de tarefa não é prova suficiente.</p></article>
          </div>
        </section>

        <section className={styles.referenceSection} aria-labelledby="references-title">
          <div>

            <h2 id="references-title">Documentação oficial</h2>
            <p>Os conceitos de perfil, gateway, skills e Kanban seguem a documentação oficial. A configuração e o fluxo de trabalho descritos aqui são específicos do meu ambiente.</p>
          </div>
          <div className={styles.referenceLinks}>
            <a href="https://hermes-agent.nousresearch.com/docs/user-guide/profiles" target="_blank" rel="noreferrer">Perfis do Hermes Agent ↗</a>
            <a href="https://hermes-agent.nousresearch.com/docs/user-guide/features/kanban" target="_blank" rel="noreferrer">Kanban do Hermes Agent ↗</a>
          </div>
        </section>

        <footer className={styles.caseFooter}>
          <span>Pedro Colavite Conilho · estudo de caso técnico</span>
          <Link href="/">Voltar ao portfólio ↑</Link>
        </footer>
      </div>
    </main>
  );
}
