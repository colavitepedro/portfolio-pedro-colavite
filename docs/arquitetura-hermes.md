# Estudo aplicado: orquestração de agentes em desenvolvimento

> Análise conceitual do meu workflow pessoal com Hermes Agent. O estudo descreve práticas de orquestração e verificação; não é uma implementação do framework nem um inventário da infraestrutura usada.

## Resumo

O estudo examina como organizar tarefas de engenharia de software assistidas por LLMs sem tratar a resposta do modelo como prova de conclusão. O workflow separa contrato da tarefa, preparação de contexto, planejamento, execução por ferramentas ou agentes, estado persistente quando necessário e validação do artefato.

A proposta é operacional: tornar explícitos o objetivo, as restrições, as dependências e as evidências de aceite. Não são apresentados benchmarks, fine-tuning, taxas de acerto ou ganhos quantitativos de produtividade.

## Mapa lógico da infraestrutura

```mermaid
flowchart LR
    subgraph Intake[Entrada]
      request[Solicitação e contrato]
      gateway[Gateway e roteamento]
      request --> gateway
    end

    subgraph Context[Contexto]
      profile[Perfil de execução]
      memory[Memória pertinente]
      skills[Skills sob demanda]
      profile --> memory
      profile --> skills
    end

    subgraph Orchestration[Orquestração]
      coordinator[Agente coordenador]
      plan[Plano e dependências]
      gateway --> coordinator --> plan
      memory --> coordinator
      skills --> coordinator
    end

    subgraph Execution[Execução]
      direct[Execução direta]
      delegated[Subagentes]
      tools[Ferramentas habilitadas]
      plan --> direct
      plan --> delegated
      direct --> tools
      delegated --> tools
    end

    subgraph StateAndEvidence[Estado e evidências]
      board[(Kanban persistente, quando necessário)]
      artifact[Artefato produzido]
      checks[Testes, revisão e leitura do resultado]
      delivery[Entrega com evidências e limitações]
      plan -. estado durável .-> board
      tools --> artifact --> checks --> delivery
    end
```

O diagrama representa responsabilidades e fluxo de dados, não topologia física, estado operacional ou configuração de servidor. O Kanban é usado quando o trabalho precisa de estado durável; não substitui a chamada transitória de delegação. Detalhes de sessão, credenciais, endpoints, permissões específicas e projetos privados não são publicados.

## Fluxo de decisão e execução

```mermaid
flowchart TD
    start[Definir objetivo, escopo e aceite]
    context[Selecionar contexto, skills e ferramentas]
    decision{Subtarefa independente e verificável?}
    direct[Executar no agente coordenador]
    delegate[Delegar unidade com limites explícitos]
    merge[Integrar resultados e inspecionar artefatos]
    checks[Executar testes e revisão]
    accepted{Critérios de aceite atendidos?}
    deliver[Registrar evidências e entregar]
    iterate[Corrigir e repetir verificações]

    start --> context --> decision
    decision -- Não --> direct
    decision -- Sim --> delegate
    direct --> merge
    delegate --> merge
    merge --> checks --> accepted
    accepted -- Sim --> deliver
    accepted -- Não --> iterate --> context
```

O caminho de delegação serve a etapas com fronteiras claras. O resultado retorna ao agente coordenador para integração; testes e revisão continuam necessários nos dois ramos.

## Componentes do workflow

### 1. Contrato da tarefa

Antes da execução, a solicitação é traduzida em objetivo, escopo, restrições, pré-requisitos e critérios verificáveis de aceite. Essa etapa também identifica efeitos externos que exigem aprovação e define o que não deve ser alterado.

### 2. Engenharia de contexto

O contexto é selecionado em função da tarefa. Perfis do Hermes mantêm configurações, sessões, memória e skills próprias; as skills são documentos procedimentais carregados quando pertinentes. Separar contexto ajuda a evitar mistura de estado, mas não constitui isolamento de segurança do sistema operacional.

### 3. Planejamento e delegação

O agente coordenador decide se executa diretamente ou divide o trabalho. `delegate_task` funciona como uma chamada de delegação delimitada: a subtarefa recebe uma conversa e uma sessão de terminal próprias, herda as ferramentas habilitadas do agente chamador e devolve um resultado ao fluxo coordenador. O relato do agente delegado continua sujeito a revisão.

A delegação é mais adequada quando a etapa tem escopo claro e pode ser avaliada separadamente. Tarefas com dependências são ordenadas; paralelização não é usada como substituto para planejamento ou integração.

### 4. Estado persistente

Quando o trabalho precisa sobreviver a uma sessão, atravessar perfis ou admitir dependências e intervenção humana, o Kanban oferece estado durável: cartões, responsáveis, status, comentários, vínculos de dependência e handoffs. Ele é uma primitiva diferente de `delegate_task`, que retorna uma resposta e não funciona como fila persistente.

### 5. Execução com ferramentas

Ferramentas habilitadas permitem ler e alterar arquivos, executar testes e consultar documentação. O acesso disponível é herdado da configuração do agente coordenador; escopo em texto não substitui permissões técnicas. Ações de publicação, mensagens e alterações remotas são tratadas de acordo com seu impacto e autorização.

### 6. Verificação e entrega

A validação ocorre sobre o artefato: testes, lint, typecheck, build, revisão de diff, leitura de arquivos ou confirmação do estado no sistema-alvo, conforme a tarefa. Um log, resumo ou status de cartão não substitui a verificação correspondente. A entrega distingue o que foi executado, o que foi verificado e o que continua pendente.

## Ciclo de execução

1. Definir objetivo, restrições, pré-requisitos e critérios de aceite.
2. Selecionar contexto, skills, referências e ferramentas pertinentes.
3. Planejar as etapas e suas dependências; delegar apenas unidades com fronteiras claras.
4. Executar e registrar o estado durável quando o trabalho exigir continuidade.
5. Verificar o artefato com testes e leitura do resultado real.
6. Entregar evidências, limitações e próximos passos sem transformar hipóteses em resultados.

## Controles e limitações

- **Saídas de LLM:** podem conter erros, omissões ou afirmações sem suporte. A validação determinística e a revisão continuam necessárias.
- **Delegação:** reduz a carga de execução de uma etapa delimitada, mas introduz custo de integração e não garante correção.
- **Perfis:** mantêm estado e configuração separados, mas não são sandboxes; ferramentas locais operam sob as permissões do processo e do usuário.
- **Kanban:** fornece estado e handoff duráveis, mas o registro de uma tarefa não comprova que o artefato atende ao aceite.
- **Avaliação:** este documento é uma análise qualitativa de workflow. Não mede qualidade comparativa de modelos, latência, custo ou produtividade.
- **Privacidade:** configurações pessoais, chaves, transcrições, detalhes de infraestrutura e dados de projetos privados foram omitidos.

## Referências oficiais

- [Perfis do Hermes Agent](https://hermes-agent.nousresearch.com/docs/user-guide/profiles)
- [Sistema de skills](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills)
- [Delegação de agentes](https://hermes-agent.nousresearch.com/docs/user-guide/features/delegation)
- [Kanban e colaboração entre perfis](https://hermes-agent.nousresearch.com/docs/user-guide/features/kanban)
