---
repo: "codaqui/institucional"
name: "institucional"
description: "Repositório central da Codaqui, possui os documentos e discussões."
readmeQualityOk: true
url: "https://github.com/codaqui/institucional"
homepage: "https://codaqui.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [79]
topics: ["documentation", "institucional", "hacktoberfest"]
stars: 36
forks: 24
openIssues: 11
closedIssues: 197
watchers: 4
contributors: 25
recentReleases: 0
createdAt: "2022-03-08T03:33:49Z"
lastCommitAt: "2026-12-18T15:08:30Z"
lastReleaseAt: "2026-04-15T21:28:43Z"
status: "thriving"
tags: ["solo_builder", "funded", "community_hub", "fork_magnet"]
healthScore: 99
undervaluedScore: 66
maintainers: ["github-actions[bot]", "endersonmenezes", "Amad3eu"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3a3dce4758e7257c770bf724d0547a2ad7e2fabe3d3e259ceecb4bc3f57c7a2/codaqui/institucional"
fundingLinks: ["CUSTOM:https://codaqui.dev/participe/apoiar"]
discussionCount: 86
---

# CODAQUI

Codaqui é uma **associação brasileira sem fins lucrativos** que democratiza educação em tecnologia para jovens, servindo como guarda-chuva para comunidades parceiras de tech.

**Site**: https://codaqui.dev · **CNPJ**: 44.593.429/0001-05

---

## Sobre o Repositório

Este repositório é um **monorepo** com duas camadas:

| Camada | Diretório | Stack | Hospedagem |
|--------|-----------|-------|------------|
| **Site** — portal codaqui.dev, blog, trilhas e sites whitelabel das comunidades | [`frontend/`](https://github.com/codaqui/institucional/blob/HEAD/frontend) | Astro 7 · React 19 · Tailwind/MUI | Cloudflare Pages — automático via CI |
| **API** — eventos, ledger, Stripe, membros, e-mails | [`backend/`](https://github.com/codaqui/institucional/blob/HEAD/backend/README.md) | NestJS 11 · TypeORM · PostgreSQL 18 | Servidor ARM64 (Podman Compose) |

Na raiz ficam também os **scripts de sincronização** (`scripts/`), que buscam dados externos (Discord, Meetup, analytics) e gravam snapshots versionados em `static/`, consumidos pelo build do site. O `backend/` **nunca** é publicado junto com o site.

---
