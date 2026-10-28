# Portfólio de Pedro Colavite Conilho

Portfólio pessoal em português, feito com Next.js App Router, React e TypeScript. Reúne experiência profissional, formação e projetos de desenvolvimento web, cloud e IA aplicada.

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

- Atualize a apresentação e os destaques em `app/page.tsx`; o catálogo de repositórios fica em `app/data/github-projects.ts`.
- Imagens locais ficam em `public/images/`.
- O e-mail e os links de perfil são os dados de contato exibidos no site.
- CoVet Platform e ClassOps aparecem como projetos com código-fonte privado. Os links das demonstrações não foram incluídos: um endereço verificado apontou para conteúdo de outra aplicação e o outro estava pausado.
- O currículo PDF não foi incluído para não publicar dados pessoais adicionais sem necessidade.

## Projetos do GitHub

A rota `/projetos` lista os 18 repositórios públicos próprios identificados no snapshot de 28/10/2026, com busca por nome/assunto e filtro por linguagem. Forks e o repositório usado apenas para o perfil GitHub não entram na contagem. Uma contribuição verificada em repositório de outra conta aparece separada.

## Estudo de caso: arquitetura Hermes Agent

O site inclui `/projetos/hermes`, com um diagrama conceitual de responsabilidades, fluxo de trabalho e limites de privacidade. O documento `docs/arquitetura-hermes.md` descreve o modelo lógico sem inventário operacional.

O estudo descreve, em nível lógico, a relação entre coordenação, execução delegada, contexto, estado do trabalho e verificação. Versões, canais, estados e configurações do servidor não são publicados.

## SEO e publicação

O projeto inclui metadados Open Graph e Twitter, `robots.txt` e sitemap. Configure `NEXT_PUBLIC_SITE_URL` com o endereço final do site antes da publicação para habilitar canonical, sitemap e host corretos.

Para publicar, importe o repositório na Vercel ou configure outro host compatível com Next.js e defina a variável de ambiente acima. O repositório GitHub é privado; o site ainda não está publicado.

## Créditos de imagem

A foto de perfil foi obtida do avatar público da conta GitHub `colavitepedro`. O diagrama do Deblix veio do README do repositório público do projeto.
