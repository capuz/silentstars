---
repo: "org-nexus-projects/ufabc-next"
name: "ufabc-next"
description: "📈 Plataforma web para auxiliar na graduação dos alunos da UFABC com informações sobre a performance, processo de matrículas e os discentes da universidade"
readmeQualityOk: true
url: "https://github.com/org-nexus-projects/ufabc-next"
homepage: "https://ufabcnext.com/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [53, 21]
topics: ["ufabc", "ufabcnext", "ufabc-next", "nexus", "nexus-ufabc"]
stars: 75
forks: 22
openIssues: 8
closedIssues: 84
watchers: 4
contributors: 25
recentReleases: 0
createdAt: "2019-03-01T00:42:44Z"
lastCommitAt: "2026-12-27T15:19:04Z"
lastReleaseAt: "2026-09-01T16:15:37Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 53
maintainers: ["Joabesv", "brMonteiro-G", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/173209624/6ed94480-7402-11e9-828a-4bf48b8c698c"
---

### Este repositório reúne as aplicações e os pacotes que o sustenta.

## Workspace

| Área             | Responsabilidade                                                       |
| ---------------- | ---------------------------------------------------------------------- |
| `apps/web`       | Frontend principal, que corresponde ao site do next.                   |
| `apps/core`      | API em Fastify que corresponde ao backend do next, é o coração de tudo.|
| `apps/extension` | Extensão de navegador                                                  |
| `apps/static`    | Landing page do next                                                   |
| `packages/*`     | Bibliotecas compartilhadas de API, banco, filas, testes e utilitários. |

## Desenvolvimento local

O workspace requer Node.js `^24` e pnpm `^10`. A API também usa Docker Compose para seus serviços locais.

```sh
pnpm install
```

Copie o arquivo de configuração global e preencha as integrações necessárias:

```sh
cp .env.example .env
```
