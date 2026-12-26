---
repo: "Comunidade-Cafe-Bugado/eventos"
name: "eventos"
description: "Uma plataforma moderna e minimalista da Comunidade Café Bugado para descobrir e participar dos melhores eventos, com design limpo, dark mode, painel administrativo e animações suaves."
readmeQualityOk: true
url: "https://github.com/Comunidade-Cafe-Bugado/eventos"
homepage: "https://eventos.cafebugado.com.br/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["colaboradores", "eventos", "reactjs", "supabase"]
stars: 16
forks: 4
openIssues: 38
closedIssues: 100
watchers: 0
contributors: 13
recentReleases: 0
createdAt: "2026-01-29T04:21:45Z"
lastCommitAt: "2026-12-26T20:42:22Z"
lastReleaseAt: "2026-03-13T11:09:54Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 89
undervaluedScore: 62
maintainers: ["darioreisjr", "brulprado", "darioreispro"]
openGraphImageUrl: "https://opengraph.githubassets.com/3eb1e227c74090dd4cfe474e8aa4c7333d7789dd9049249844f6fad118ce3cbf/Comunidade-Cafe-Bugado/eventos"
---

# Eventos Café Bugado

Plataforma da Comunidade Café Bugado para descobrir e participar dos melhores eventos de tecnologia.

**Site:** [cafebugado.com.br](https://cafebugado.com.br)

## Stack

- **Framework:** Next.js 16 (App Router, Server Components)
- **UI:** MUI (Material UI) + Emotion
- **Estado global:** Zustand
- **Backend:** integração com a API dedicada (FastAPI) removida — em processo de troca de API, ver [SPRINT.md](https://github.com/Comunidade-Cafe-Bugado/eventos/blob/HEAD/SPRINT.md)
- **Erros:** Sentry (`@sentry/nextjs`)
- **Analytics:** Vercel Analytics + Speed Insights + Web Vitals
- **Testes:** Vitest + Testing Library + MSW + Playwright (E2E) + Storybook
- **CI/CD:** GitHub Actions (ci, pr-developer, pr-main, release, codeql, pr-labeler)
- **Deploy:** Vercel (produção automática no push em `main`)

Não existe painel administrativo — foi uma decisão de negócio definitiva. Gerenciar eventos/tags/contribuintes/galeria é feito direto no backend dedicado (repositório separado); este app só lê dados públicos via GET.
