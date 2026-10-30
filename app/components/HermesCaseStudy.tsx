import Link from "next/link";
import LanguageSwitch, { type Locale } from "./LanguageSwitch";

const styles = {
  casePage: "casePage",
  shell: "shell",
  caseNav: "caseNav",
  caseIndex: "caseIndex",
  caseHero: "caseHero",
  kicker: "kicker",
  lead: "lead",
  stats: "stats",
  stat: "stat",
  section: "section",
  sectionHeading: "sectionHeading",
  architecture: "architecture",
  infraMap: "infraMap",
  infraLane: "infraLane",
  infraLaneTitle: "infraLaneTitle",
  infraNodes: "infraNodes",
  infraNode: "infraNode",
  infraConnector: "infraConnector",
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
  flowDiagramIntro: "flowDiagramIntro",
  executionDiagram: "executionDiagram",
  executionStart: "executionStart",
  executionConnector: "executionConnector",
  executionDecision: "executionDecision",
  executionBranches: "executionBranches",
  executionBranch: "executionBranch",
  executionMerge: "executionMerge",
  executionOutcomes: "executionOutcomes",
  executionOutcome: "executionOutcome",
  scopePanel: "scopePanel",
  scopeSummary: "scopeSummary",
  scopeLabel: "scopeLabel",
  scopeDetails: "scopeDetails",
  boundaries: "boundaries",
  referenceSection: "referenceSection",
  referenceLinks: "referenceLinks",
  caseFooter: "caseFooter",
};

type CaseItem = { title: string; body: string };

type CaseCopy = {
  home: string;
  languageHref: string;
  navLabel: string;
  back: string;
  navMeta: string;
  tocLabel: string;
  tocInfrastructure: string;
  tocArchitecture: string;
  tocWorkflow: string;
  tocControls: string;
  tocScope: string;
  tocReferences: string;
  kicker: string;
  title: string;
  lead: string;
  statsLabel: string;
  stats: { value: string; label: string }[];
  architectureTitle: string;
  architectureIntro: string;
  infraTitle: string;
  infraIntro: string;
  infraLanes: { title: string; items: CaseItem[] }[];
  infraCaption: string;
  diagramLabel: string;
  environment: string;
  flow: string[];
  diagramCaption: string;
  componentsTitle: string;
  components: { layer: string; title: string; body: string }[];
  controlsTitle: string;
  controls: CaseItem[];
  workflowTitle: string;
  workflow: { number: string; title: string; body: string }[];
  workflowNote: string;
  flowDiagramTitle: string;
  flowDiagramIntro: string;
  flowStartTitle: string;
  flowStartBody: string;
  flowDecision: string;
  flowDirect: CaseItem;
  flowDelegated: CaseItem;
  flowMerge: CaseItem;
  flowAccepted: CaseItem;
  flowRework: CaseItem;
  scopeTitle: string;
  scopeIntro: string;
  scopeLabel: string;
  scopeLead: string;
  scopeBody: string;
  scopeDetails: CaseItem[];
  boundaries: CaseItem[];
  referencesTitle: string;
  referencesBody: string;
  profileDocs: string;
  skillsDocs: string;
  kanbanDocs: string;
  delegationDocs: string;
  footer: string;
  footerLink: string;
};

const copy: Record<Locale, CaseCopy> = {
  pt: {
    home: "/",
    languageHref: "/en/projects/hermes",
    navLabel: "Navegação do projeto técnico",
    back: "Voltar ao portfólio",
    navMeta: "Projeto técnico · LLMs e agentes",
    tocLabel: "Seções do projeto técnico",
    tocInfrastructure: "Mapa da infraestrutura",
    tocArchitecture: "Etapas do trabalho",
    tocWorkflow: "Da tarefa à entrega",
    tocControls: "Verificação",
    tocScope: "Escopo e limites",
    tocReferences: "Referências",
    kicker: "Projeto aplicado · engenharia de software assistida por LLMs",
    title: "Workflow de desenvolvimento com Hermes Agent",
    lead: "Como organizo tarefas de software com Hermes Agent: defino o objetivo, preparo o contexto, coordeno ferramentas e verifico o resultado.",
    statsLabel: "Elementos do workflow",
    stats: [
      { value: "Contrato", label: "objetivo · restrições · aceite" },
      { value: "Contexto", label: "perfil · skills · memória" },
      { value: "Orquestração", label: "delegação · dependências" },
      { value: "Evidência", label: "testes · revisão · artefatos" },
    ],
    architectureTitle: "Etapas do trabalho",
    architectureIntro: "O processo define a tarefa, seleciona o contexto necessário, executa as etapas e verifica o resultado antes de concluir.",
    infraTitle: "Como as partes se conectam",
    infraIntro: "O mapa acompanha o caminho desde a solicitação até a entrega verificada. Ele mostra as funções de cada camada sem expor detalhes privados do ambiente.",
    infraLanes: [
      { title: "Entrada e roteamento", items: [
        { title: "Canais de interação", body: "Solicitação, objetivo, restrições e resposta ao usuário." },
        { title: "Gateway do agente", body: "Recebe a tarefa e encaminha a execução ao perfil adequado." },
      ] },
      { title: "Contexto e coordenação", items: [
        { title: "Perfil e contexto", body: "Instruções, memória pertinente e skills carregadas conforme o trabalho." },
        { title: "Orquestrador", body: "Planeja etapas, identifica dependências e define os critérios de aceite." },
      ] },
      { title: "Execução e capacidades", items: [
        { title: "Agente coordenador", body: "Executa diretamente o que não precisa de delegação." },
        { title: "Agentes delegados", body: "Tratam subtarefas com conversa e sessão próprias, mantendo o escopo definido." },
        { title: "Adaptadores de ferramentas", body: "Acesso a arquivos, terminal, navegador, pesquisa e integrações habilitadas." },
      ] },
      { title: "Estado e evidências", items: [
        { title: "Kanban persistente", body: "Acompanha tarefas duráveis, responsáveis, estados e dependências quando há continuidade." },
        { title: "Artefatos e verificações", body: "Código, testes, revisão, leitura do resultado e entrega com limites explícitos." },
      ] },
    ],
    infraCaption: "Diagrama lógico e sanitizado. Não inclui hosts, endereços, portas, nomes internos de perfis, credenciais, sessões ou estado operacional.",
    diagramLabel: "Pipeline conceitual de trabalho com Hermes Agent",
    environment: "Workflow pessoal de desenvolvimento · Hermes Agent",
    flow: ["Requisito e aceite", "Contexto e plano", "Execução com ferramentas", "Verificação e entrega"],
    diagramCaption: "Modelo lógico do processo. O estudo não publica configurações, sessões, credenciais ou detalhes operacionais do ambiente pessoal.",
    componentsTitle: "Camadas e responsabilidades",
    components: [
      { layer: "01 · Entrada", title: "Contrato da tarefa", body: "A solicitação é traduzida em objetivo, escopo, restrições e critérios de aceite. Isso reduz ambiguidades e define o que precisa ser demonstrado na entrega." },
      { layer: "02 · Contexto", title: "Seleção de contexto", body: "Perfil, memória pertinente e skills especializadas são selecionados conforme a tarefa. O carregamento sob demanda evita tratar todo o conhecimento disponível como igualmente relevante." },
      { layer: "03 · Planejamento", title: "Decomposição e roteamento", body: "O coordenador decide o que executar diretamente e o que delegar. A paralelização é reservada a etapas independentes; dependências permanecem explícitas." },
      { layer: "04 · Execução", title: "Agentes e ferramentas", body: "A delegação cria uma conversa e uma sessão de terminal próprias para a subtarefa; as ferramentas disponíveis são herdadas do agente chamador. O escopo da instrução delimita o trabalho, mas não transforma o processo em sandbox." },
      { layer: "05 · Estado", title: "Rastreabilidade do trabalho", body: "Tarefas duráveis, responsáveis, estados e dependências podem ser acompanhados no Kanban. Isso é distinto da chamada transitória usada para delegar uma subtarefa." },
      { layer: "06 · Aceite", title: "Verificação do artefato", body: "Testes, build, revisão do diff e leitura do resultado real verificam se o artefato atende aos critérios. Um relato de sucesso, por si só, não fecha a tarefa." },
    ],
    controlsTitle: "O que confiro antes de entregar",
    controls: [
      { title: "Contexto delimitado", body: "Carregar instruções e skills pertinentes à tarefa, separar projetos e evitar misturar estado persistente de trabalhos diferentes." },
      { title: "Paralelização consciente", body: "Delegar quando houver uma fronteira clara de trabalho; manter a coordenação e a integração no agente responsável pela entrega." },
      { title: "Evidência antes de conclusão", body: "Executar testes e inspecionar os artefatos produzidos. Para alterações externas, ler de volta o alvo exato antes de afirmar que a operação foi concluída." },
      { title: "Aprovação de efeitos externos", body: "Publicações, deploys e alterações remotas exigem autorização compatível com o impacto. Credenciais não devem ser copiadas para conteúdo público ou mensagens." },
    ],
    workflowTitle: "Da tarefa à entrega",
    workflow: [
      { number: "01", title: "Especificar", body: "Registrar objetivo, limites, pré-requisitos e critérios verificáveis de aceite." },
      { number: "02", title: "Preparar contexto", body: "Selecionar arquivos, documentação, skills e ferramentas necessários, sem ampliar o escopo da tarefa." },
      { number: "03", title: "Planejar e executar", body: "Decompor o trabalho, respeitar dependências e delegar somente etapas com limites claros." },
      { number: "04", title: "Validar", body: "Executar testes adequados, revisar alterações e conferir os resultados no artefato ou sistema-alvo." },
      { number: "05", title: "Entregar", body: "Relatar o que foi feito, o que foi verificado e quais limitações ou etapas pendentes permanecem." },
    ],
    workflowNote: "A delegação reduz carga de coordenação em etapas delimitadas, mas acrescenta custo de integração. O resultado do agente continua sujeito a revisão independente e aos mesmos critérios de aceite.",
    flowDiagramTitle: "Fluxo de decisão e verificação",
    flowDiagramIntro: "A escolha entre execução direta e delegação depende de independência, fronteira de escopo e possibilidade de validar a saída separadamente.",
    flowStartTitle: "Contrato da tarefa",
    flowStartBody: "Objetivo, restrições, dependências e evidência esperada.",
    flowDecision: "A subtarefa é independente e pode ser verificada isoladamente?",
    flowDirect: { title: "Não: execução coordenada", body: "Manter a etapa no agente coordenador quando exige contexto compartilhado ou altera dependências em sequência." },
    flowDelegated: { title: "Sim: delegação delimitada", body: "Delegar uma unidade com entradas, saída esperada e critérios de aceite explícitos." },
    flowMerge: { title: "Integração e verificação", body: "Consolidar alterações, executar testes, revisar o diff e conferir o artefato real." },
    flowAccepted: { title: "Aceite", body: "Critérios atendidos: registrar evidências e entregar." },
    flowRework: { title: "Iteração", body: "Falha ou lacuna: corrigir, reexecutar verificações e repetir o aceite." },
    scopeTitle: "Escopo e limites",
    scopeIntro: "Esta página apresenta meu uso de Hermes Agent em um processo pessoal de desenvolvimento. Não é uma implementação do framework, uma comparação entre modelos ou uma avaliação quantitativa de desempenho.",
    scopeLabel: "Escopo publicado",
    scopeLead: "Workflow aplicado, sem alegações de benchmark",
    scopeBody: "O foco está na organização de tarefas com LLMs e nos controles usados para verificar entregas. Não são atribuídos ganhos de produtividade ou taxas de acerto sem uma avaliação mensurável.",
    scopeDetails: [
      { title: "Perfis", body: "Separar configuração e contexto de trabalho não equivale a isolamento de segurança do sistema operacional." },
      { title: "LLMs", body: "Saídas podem conter erros, omissões ou afirmações sem suporte; execução de ferramenta também pode falhar." },
      { title: "Avaliação", body: "O estudo é qualitativo e operacional; não apresenta benchmark, fine-tuning ou métricas comparativas de modelos." },
    ],
    boundaries: [
      { title: "Segurança", body: "Perfis não são sandboxes. Permissões das ferramentas e aprovação humana continuam sendo fronteiras importantes para ações com efeito externo." },
      { title: "Privacidade", body: "Credenciais, conteúdo de sessões, configurações específicas e dados de projetos privados foram omitidos." },
      { title: "Validação", body: "Não são publicados resultados de desempenho não medidos. Cada conclusão é limitada ao processo e às evidências descritas." },
    ],
    referencesTitle: "Documentação de referência",
    referencesBody: "A documentação oficial do Hermes Agent descreve perfis, skills, delegação e Kanban. A composição do workflow e os critérios apresentados refletem como aplico a ferramenta neste processo.",
    profileDocs: "Perfis e estado de trabalho",
    skillsDocs: "Skills e contexto especializado",
    kanbanDocs: "Kanban e estado persistente",
    delegationDocs: "Delegação de agentes",
    footer: "Projeto técnico aplicado",
    footerLink: "Voltar ao portfólio",
  },
  en: {
    home: "/en",
    languageHref: "/projetos/hermes",
    navLabel: "Technical project navigation",
    back: "Back to portfolio",
    navMeta: "Technical project · LLMs and agents",
    tocLabel: "Technical project sections",
    tocInfrastructure: "Infrastructure map",
    tocArchitecture: "Work stages",
    tocWorkflow: "Task to delivery",
    tocControls: "Verification",
    tocScope: "Scope and limits",
    tocReferences: "References",
    kicker: "Applied project · LLM-assisted software engineering",
    title: "A development workflow with Hermes Agent",
    lead: "How I organize software tasks with Hermes Agent: define the goal, prepare context, coordinate tools, and verify the result.",
    statsLabel: "Workflow elements",
    stats: [
      { value: "Contract", label: "goal · constraints · acceptance" },
      { value: "Context", label: "profile · skills · memory" },
      { value: "Orchestration", label: "delegation · dependencies" },
      { value: "Evidence", label: "tests · review · artifacts" },
    ],
    architectureTitle: "Work stages",
    architectureIntro: "The process defines the task, selects the required context, executes each step, and checks the result before completion.",
    infraTitle: "How the parts connect",
    infraIntro: "The map follows a request through to a verified delivery. It shows each layer's role without exposing private environment details.",
    infraLanes: [
      { title: "Intake and routing", items: [
        { title: "Interaction channels", body: "Request, goal, constraints, and response to the user." },
        { title: "Agent gateway", body: "Receives the task and routes execution to the appropriate profile." },
      ] },
      { title: "Context and coordination", items: [
        { title: "Profile and context", body: "Instructions, relevant memory, and skills loaded for the task." },
        { title: "Orchestrator", body: "Plans steps, identifies dependencies, and sets acceptance criteria." },
      ] },
      { title: "Execution and capabilities", items: [
        { title: "Coordinating agent", body: "Executes directly what does not require delegation." },
        { title: "Delegated agents", body: "Handle subtasks in their own conversation and session, within the stated scope." },
        { title: "Tool adapters", body: "Access to files, terminal, browser, web research, and enabled integrations." },
      ] },
      { title: "State and evidence", items: [
        { title: "Persistent Kanban", body: "Tracks durable tasks, owners, statuses, and dependencies when continuity is needed." },
        { title: "Artifacts and checks", body: "Code, tests, review, read-back, and delivery with stated limitations." },
      ] },
    ],
    infraCaption: "Sanitized logical diagram. It omits hosts, addresses, ports, internal profile names, credentials, sessions, and operational status.",
    diagramLabel: "Conceptual Hermes Agent workflow pipeline",
    environment: "Personal development workflow · Hermes Agent",
    flow: ["Requirement and acceptance", "Context and plan", "Tool-assisted execution", "Verification and delivery"],
    diagramCaption: "Logical model of the process. Personal settings, sessions, credentials, and operational environment details are not published.",
    componentsTitle: "Layers and responsibilities",
    components: [
      { layer: "01 · Intake", title: "Task contract", body: "The request is expressed as a goal, scope, constraints, and acceptance criteria. This reduces ambiguity and defines what the delivery must demonstrate." },
      { layer: "02 · Context", title: "Context selection", body: "Relevant profile configuration, memory, and specialized skills are selected for the task. On-demand loading avoids treating all available knowledge as equally relevant." },
      { layer: "03 · Planning", title: "Decomposition and routing", body: "The coordinator decides what to execute directly and what to delegate. Parallelism is reserved for independent steps; dependencies remain explicit." },
      { layer: "04 · Execution", title: "Agents and tools", body: "Delegation creates a separate conversation and terminal session for the subtask; available tools are inherited from the caller. Task instructions define the scope, but do not turn the process into a sandbox." },
      { layer: "05 · State", title: "Work traceability", body: "Durable tasks, owners, statuses, and dependencies can be tracked in Kanban. This differs from the transient call used to delegate a subtask." },
      { layer: "06 · Acceptance", title: "Artifact verification", body: "Tests, builds, diff review, and reading back the actual result check whether the artifact meets its criteria. A success report alone does not close the task." },
    ],
    controlsTitle: "What I check before delivery",
    controls: [
      { title: "Scoped context", body: "Load task-relevant instructions and skills, keep projects separate, and avoid mixing persistent state across unrelated work." },
      { title: "Deliberate parallelism", body: "Delegate only across a clear work boundary; keep coordination and integration with the agent responsible for delivery." },
      { title: "Evidence before completion", body: "Run tests and inspect generated artifacts. For external changes, read back the exact target before reporting success." },
      { title: "Approval for side effects", body: "Publishing, deployments, and remote updates require authorization appropriate to their impact. Credentials must not be copied into public content or messages." },
    ],
    workflowTitle: "From task to delivery",
    workflow: [
      { number: "01", title: "Specify", body: "Record the goal, boundaries, prerequisites, and verifiable acceptance criteria." },
      { number: "02", title: "Prepare context", body: "Select the files, documentation, skills, and tools needed without expanding the task scope." },
      { number: "03", title: "Plan and execute", body: "Decompose work, respect dependencies, and delegate only steps with clear boundaries." },
      { number: "04", title: "Validate", body: "Run appropriate tests, review changes, and inspect results in the artifact or target system." },
      { number: "05", title: "Deliver", body: "Report what changed, what was verified, and which limitations or follow-up steps remain." },
    ],
    workflowNote: "Delegation can reduce coordination load for bounded steps, but adds integration cost. Agent output still requires independent review against the same acceptance criteria.",
    flowDiagramTitle: "Decision and verification flow",
    flowDiagramIntro: "Choosing between direct execution and delegation depends on independence, scope boundaries, and whether the output can be verified separately.",
    flowStartTitle: "Task contract",
    flowStartBody: "Goal, constraints, dependencies, and expected evidence.",
    flowDecision: "Is the subtask independent and verifiable in isolation?",
    flowDirect: { title: "No: coordinated execution", body: "Keep the step with the coordinating agent when it needs shared context or changes sequential dependencies." },
    flowDelegated: { title: "Yes: bounded delegation", body: "Delegate a unit with explicit inputs, expected output, and acceptance criteria." },
    flowMerge: { title: "Integrate and verify", body: "Consolidate changes, run tests, review the diff, and inspect the actual artifact." },
    flowAccepted: { title: "Accept", body: "Criteria pass: record evidence and deliver." },
    flowRework: { title: "Iterate", body: "Failure or gap: correct, rerun checks, and repeat acceptance." },
    scopeTitle: "Scope and limits",
    scopeIntro: "This page presents my use of Hermes Agent in a personal development workflow. It is not an implementation of the framework, a model comparison, or a quantitative performance evaluation.",
    scopeLabel: "Published scope",
    scopeLead: "Applied workflow, no benchmark claims",
    scopeBody: "The focus is on organizing LLM-assisted tasks and the controls used to verify deliveries. No productivity gains or accuracy rates are claimed without measurable evaluation.",
    scopeDetails: [
      { title: "Profiles", body: "Separating work configuration and context is not equivalent to operating-system security isolation." },
      { title: "LLMs", body: "Outputs can contain errors, omissions, or unsupported claims; tool execution can fail as well." },
      { title: "Evaluation", body: "This is a qualitative, operational study; it includes no benchmark, fine-tuning, or comparative model metrics." },
    ],
    boundaries: [
      { title: "Security", body: "Profiles are not sandboxes. Tool permissions and human approval remain important boundaries for actions with external effects." },
      { title: "Privacy", body: "Credentials, session content, specific settings, and private-project data have been omitted." },
      { title: "Verification", body: "Unmeasured performance results are not published. Conclusions are limited to the described process and evidence." },
    ],
    referencesTitle: "Reference documentation",
    referencesBody: "The official Hermes Agent documentation describes profiles, skills, delegation, and Kanban. The workflow composition and criteria reflect how I apply the tool in this process.",
    profileDocs: "Profiles and work state",
    skillsDocs: "Skills and specialized context",
    kanbanDocs: "Kanban and persistent state",
    delegationDocs: "Agent delegation",
    footer: "Applied technical project",
    footerLink: "Back to portfolio",
  },
};

function Stat({ value, label }: { value: string; label: string }) {
  return <div className={styles.stat}><strong>{value}</strong><span>{label}</span></div>;
}

export default function HermesCaseStudy({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const isPt = locale === "pt";

  return (
    <main className={styles.casePage} lang={isPt ? "pt-BR" : "en"}>
      <div className={styles.shell}>
        <nav className={styles.caseNav} aria-label={text.navLabel}>
          <Link href={text.home}>← {text.back}</Link>
          <div className="case-nav-actions">
            <span>{text.navMeta}</span>
            <LanguageSwitch locale={locale} href={text.languageHref} />
          </div>
        </nav>

        <header className={styles.caseHero}>
          <p className={styles.kicker}>{text.kicker}</p>
          <h1>{text.title}</h1>
          <p className={styles.lead}>{text.lead}</p>
        </header>

        <section className={styles.stats} aria-label={text.statsLabel}>
          {text.stats.map((item) => <Stat key={item.value} value={item.value} label={item.label} />)}
        </section>

        <nav className={styles.caseIndex} aria-label={text.tocLabel}>
          <a href="#infrastructure">{text.tocInfrastructure}</a>
          <a href="#architecture">{text.tocArchitecture}</a>
          <a href="#workflow">{text.tocWorkflow}</a>
          <a href="#controls">{text.tocControls}</a>
          <a href="#scope">{text.tocScope}</a>
          <a href="#references">{text.tocReferences}</a>
        </nav>

        <section className={styles.section} id="infrastructure" aria-labelledby="infrastructure-title">
          <div className={styles.sectionHeading}>
            <h2 id="infrastructure-title">{text.infraTitle}</h2>
            <p>{text.infraIntro}</p>
          </div>
          <div className={styles.infraMap} role="group" aria-label={text.infraTitle}>
            {text.infraLanes.map((lane, laneIndex) => (
              <div key={lane.title}>
                {laneIndex > 0 && <div className={styles.infraConnector} aria-hidden="true">↓</div>}
                <section className={styles.infraLane} aria-label={lane.title}>
                  <h3 className={styles.infraLaneTitle}>{lane.title}</h3>
                  <ul className={styles.infraNodes}>
                    {lane.items.map((item) => (
                      <li className={styles.infraNode} key={item.title}>
                        <strong>{item.title}</strong>
                        <span>{item.body}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            ))}
          </div>
          <p className={styles.diagramCaption}>{text.infraCaption}</p>
        </section>

        <section className={styles.section} id="architecture" aria-labelledby="architecture-title">
          <div className={styles.sectionHeading}>
            <h2 id="architecture-title">{text.architectureTitle}</h2>
            <p>{text.architectureIntro}</p>
          </div>
          <div className={styles.architecture} role="group" aria-label={text.diagramLabel}>
            <div className={styles.architectureBoundary}>
              <div className={styles.boundaryLabel}>{text.environment}</div>
              <div className={styles.layerGrid}>
                {text.components.map((component) => (
                  <article className={styles.layerCard} key={component.layer}>
                    <span className={styles.layerIndex}>{component.layer}</span>
                    <h3>{component.title}</h3>
                    <p>{component.body}</p>
                  </article>
                ))}
              </div>
              <div className={styles.flowBar}>
                {text.flow.map((step, index) => (
                  <span key={step}>{index > 0 && <b aria-hidden="true">→ </b>}{step}</span>
                ))}
              </div>
            </div>
            <p className={styles.diagramCaption}>{text.diagramCaption}</p>
          </div>
        </section>

        <section className={styles.section} id="controls" aria-labelledby="controls-title">
          <div className={styles.sectionHeading}><h2 id="controls-title">{text.controlsTitle}</h2></div>
          <div className={styles.componentGrid}>
            {text.controls.map((item) => (
              <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="workflow" aria-labelledby="workflow-title">
          <div className={styles.sectionHeading}><h2 id="workflow-title">{text.workflowTitle}</h2></div>
          <div className={styles.executionDiagram} role="group" aria-label={text.flowDiagramTitle}>
            <p className={styles.flowDiagramIntro}>{text.flowDiagramIntro}</p>
            <div className={styles.executionStart}>
              <strong>{text.flowStartTitle}</strong><span>{text.flowStartBody}</span>
            </div>
            <div className={styles.executionConnector} aria-hidden="true">↓</div>
            <div className={styles.executionDecision}>{text.flowDecision}</div>
            <div className={styles.executionBranches}>
              {[text.flowDirect, text.flowDelegated].map((branch) => (
                <article className={styles.executionBranch} key={branch.title}>
                  <h3>{branch.title}</h3><p>{branch.body}</p>
                </article>
              ))}
            </div>
            <div className={styles.executionConnector} aria-hidden="true">↓</div>
            <div className={styles.executionMerge}>
              <strong>{text.flowMerge.title}</strong><span>{text.flowMerge.body}</span>
            </div>
            <div className={styles.executionOutcomes}>
              {[text.flowAccepted, text.flowRework].map((outcome) => (
                <article className={styles.executionOutcome} key={outcome.title}>
                  <h3>{outcome.title}</h3><p>{outcome.body}</p>
                </article>
              ))}
            </div>
          </div>
          <ol className={styles.workflow}>
            {text.workflow.map((step) => (
              <li key={step.number}>
                <span>{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.body}</p></div>
              </li>
            ))}
          </ol>
          <p className={styles.workflowNote}>{text.workflowNote}</p>
        </section>

        <section className={styles.section} id="scope" aria-labelledby="scope-title">
          <div className={styles.sectionHeading}>
            <h2 id="scope-title">{text.scopeTitle}</h2>
            <p>{text.scopeIntro}</p>
          </div>
          <div className={styles.scopePanel}>
            <div className={styles.scopeSummary}>
              <span className={styles.scopeLabel}>{text.scopeLabel}</span>
              <strong>{text.scopeLead}</strong>
              <p>{text.scopeBody}</p>
            </div>
            <div className={styles.scopeDetails}>
              {text.scopeDetails.map((item) => <div key={item.title}><strong>{item.title}</strong><span>{item.body}</span></div>)}
            </div>
          </div>
          <div className={styles.boundaries}>
            {text.boundaries.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}
          </div>
        </section>

        <section className={styles.referenceSection} id="references" aria-labelledby="references-title">
          <div>
            <h2 id="references-title">{text.referencesTitle}</h2>
            <p>{text.referencesBody}</p>
          </div>
          <div className={styles.referenceLinks}>
            <a href="https://hermes-agent.nousresearch.com/docs/user-guide/profiles" target="_blank" rel="noreferrer">{text.profileDocs} ↗</a>
            <a href="https://hermes-agent.nousresearch.com/docs/user-guide/features/skills" target="_blank" rel="noreferrer">{text.skillsDocs} ↗</a>
            <a href="https://hermes-agent.nousresearch.com/docs/user-guide/features/kanban" target="_blank" rel="noreferrer">{text.kanbanDocs} ↗</a>
            <a href="https://hermes-agent.nousresearch.com/docs/user-guide/features/delegation" target="_blank" rel="noreferrer">{text.delegationDocs} ↗</a>
          </div>
        </section>

        <footer className={styles.caseFooter}>
          <span>Pedro Colavite Conilho · {text.footer}</span>
          <Link href={text.home}>{text.footerLink} ↑</Link>
        </footer>
      </div>
    </main>
  );
}
