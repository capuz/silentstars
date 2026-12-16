---
repo: "Henrry-Maximo/cycle_finance_app"
name: "cycle_finance_app"
description: "Repositório criado para resolver um problema na minha vida, um aplicativo que visa escanear seus comprovantes de pagamento, obter os dados, exibir de forma estratégica/integração com o Notion."
readmeQualityOk: true
url: "https://github.com/Henrry-Maximo/cycle_finance_app"
homepage: "https://cycle-finance-app.vercel.app/home"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["docker", "nodejs", "postgresql", "prisma-orm", "tsup", "tsx", "zod"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-04-14T18:50:56Z"
lastCommitAt: "2026-12-14T02:46:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 55
maintainers: ["Henrry-Maximo"]
openGraphImageUrl: "https://opengraph.githubassets.com/19cfec72c862951de4d912db4e5da5a83634f7bb424bff1159b2761a3e6a223d/Henrry-Maximo/cycle_finance_app"
---

# Cycle Finance App

- Software para gerenciamento financeiro que permite registrar despesas manualmente ou através da captura de comprovantes utilizando a câmera do dispositivo. O sistema oferece visualizações e análises dos gastos por dia, mês e ano.

> 🚧 **Status v1:** Em desenvolvimento

## Estrutura do Repositório

- **API**: Armazena o código backend da aplicação;
- **WEB**: Armazena a interface web do cliente;
- **MOBILE**: Armazena a interface mobile do cliente.

## Stack Ferramental

- **Backend:** Node.js, Fastify, PrismaORM v7, PostgreSQL, Redis, Docker, Zod, Swagger, FastifyMultipart, GeminiIA Client API.
- **Frontend:** React.js, React-Hook-Form, React-Router, Tanstack-Query, Shadcn, RadixUI, PhosphorIcons, Axios, Date-fns, Zod, Sonner, ReCharts, React-Helmet, Tailwindcss.
- **Mobile:** React Native.
- **Tooling:** TypeScript, ESLint, Prettier, tsup, tsx.

## Arquitetura

- API REST utilizando Fastify
- Autenticação baseada em JWT
- Autenticação automática via Refresh Token (JWT)
- Controle de acesso baseado em papéis (RBAC)
- Persistência com PostgreSQL
- Cache e Rate Limiting com Redis
- Validação de entrada com Zod
- ORM Prisma
