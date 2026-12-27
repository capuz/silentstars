---
repo: "baotoq/micro-commerce"
name: "micro-commerce"
description: ".NET 10 .NET Aspire"
readmeQualityOk: true
url: "https://github.com/baotoq/micro-commerce"
language: "C#"
languages: ["C#"]
languagePcts: [63]
topics: ["aspnet-core", "k8s", "entity-framework-core", "kubernetes", "elasticsearch", "elk-stack", "net-aspire", "fluxcd"]
stars: 100
forks: 26
openIssues: 0
closedIssues: 71
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2020-03-14T16:19:27Z"
lastCommitAt: "2026-12-27T07:50:03Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 95
undervaluedScore: 49
maintainers: ["baotoq", "Copilot", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d3576ca211046db41bbddb6142d82dfe447ea8b48629068dfc7d42dc45f205c/baotoq/micro-commerce"
---

# MicroCommerce

A Marketplace built on .NET 11, Aspire, FastEndpoints, EF Core with PostgreSQL, Temporal, Dapr,
Keycloak and a React + Vite web app. The domain vocabulary is in [CONTEXT.md](https://github.com/baotoq/micro-commerce/blob/HEAD/CONTEXT.md) and the
engineering rules are in [the constitution](https://github.com/baotoq/micro-commerce/blob/HEAD/.specify/memory/constitution.md).

## Prerequisites

| Tool | Version | Check |
|------|---------|-------|
| .NET SDK | 11.0.101 (pinned in `global.json`) | `dotnet --version` |
| Aspire CLI | 17.0 | `aspire --version` |
| Node.js and pnpm | Node 24 or later, pnpm | `node -v && pnpm -v` |
| Container runtime | Docker or Podman | `docker info` or `podman info` |
| Dapr CLI and runtime | 1.19 or later | `dapr --version` |

One-time setup:

```bash
dapr init --slim                      # installs daprd only; no containers
pnpm --dir src/MicroCommerce.Web install
```

**Podman users** need these environment variables in their shell profile. Aspire and
Testcontainers don't see a shell `docker` alias.
