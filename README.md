# Portfólio de Pedro Colavite Conilho

Portfólio pessoal em português e inglês, feito com Next.js App Router, React e TypeScript. Reúne experiência profissional, formação e projetos de desenvolvimento web, cloud e IA aplicada.

## Executar localmente

Requisitos: Node.js 22 ou compatível com a versão declarada no projeto e npm.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Acesse `http://localhost:3000`.

## Verificações

```bash
npm run lint
npm run typecheck
npm run build
```

Ou execute os três portões juntos:

```bash
npm run verify
```

## Conteúdo e privacidade

- Atualize a apresentação em `app/components/HomeContent.tsx`; o catálogo de repositórios fica em `app/data/github-projects.ts`.
- Imagens locais ficam em `public/images/`.
- O e-mail e os links de perfil são os dados de contato exibidos no site.
- Projetos com código-fonte privado e sem autorização para divulgação foram removidos da apresentação pública.
- O currículo PDF não foi incluído para não publicar dados pessoais adicionais sem necessidade.

## Projetos do GitHub

A rota `/projetos` lista os 18 repositórios públicos próprios identificados no snapshot de 28/10/2026, com busca por nome/assunto e filtro por linguagem. Forks e o repositório usado apenas para o perfil GitHub não entram na contagem. Uma contribuição verificada em repositório de outra conta aparece separada.

O seletor PT/EN conecta `/` a `/en`, `/projetos` a `/en/projects` e o estudo Hermes às rotas equivalentes. O cartão da Trezê Store inclui o repositório e a demonstração ao vivo fornecida pelo autor.

## Estudo técnico: LLMs e orquestração de agentes

As rotas `/projetos/hermes` e `/en/projects/hermes` apresentam um estudo aplicado do meu workflow com Hermes Agent. A página inclui um mapa lógico da infraestrutura, um fluxograma de decisão entre execução direta e delegação, controles de verificação e limites de segurança. O texto completo e os diagramas Mermaid ficam em `docs/arquitetura-hermes.md`; endereços, portas, credenciais e configurações internas não são publicados.

O estudo não afirma autoria do framework, não descreve configuração privada e não apresenta benchmark, fine-tuning ou ganhos quantitativos de produtividade. As referências apontam para a documentação oficial de perfis, skills, delegação e Kanban.

## SEO e publicação

O projeto inclui metadados Open Graph e Twitter, `robots.txt` e sitemap. Configure `NEXT_PUBLIC_SITE_URL` com o endereço final do site antes da publicação para habilitar canonical, sitemap e host corretos. O `next.config.ts` prepara a saída `standalone` e cabeçalhos HTTP de segurança.

O repositório permanece privado; a aplicação poderá ser pública no domínio da Oracle. O workflow [`deploy-oci.yml`](.github/workflows/deploy-oci.yml) e o setup de [`docs/deploy-oracle.md`](docs/deploy-oracle.md) estão preparados, mas o deploy automático fica desativado até configurar acesso de rede, variáveis e secrets. A VM Oracle não foi acessada nem alterada; os containers usados para preview são temporários e independentes dessa VM.

## Créditos de imagem

A foto de perfil foi obtida do avatar público da conta GitHub `colavitepedro`. O diagrama do Deblix veio do README do repositório público do projeto.
