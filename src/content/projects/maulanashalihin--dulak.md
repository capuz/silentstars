---
repo: "maulanashalihin/dulak"
name: "dulak"
description: "Full-stack boilerplate: Hono + bun:sqlite + Inertia v3 with auth, OAuth, roles, tus uploads, SSR, migrations, tests, and Docker - running entirely on Bun. Templates: React/Svelte/Vue + Tailwind v4."
readmeQualityOk: true
url: "https://github.com/maulanashalihin/dulak"
homepage: "https://dulak.pages.dev/"
language: "TypeScript"
languages: ["TypeScript", "MDX"]
languagePcts: [61, 27]
topics: ["boilerplate", "bun", "elysia", "fullstack", "inertia", "inertiajs", "react", "sqlite", "ssr", "typescript"]
stars: 11
forks: 3
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-08-03T08:18:44Z"
lastCommitAt: "2026-12-20T09:36:16Z"
lastReleaseAt: "2026-12-16T13:30:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 37
maintainers: ["maulanashalihin"]
openGraphImageUrl: "https://opengraph.githubassets.com/6f0a7923b47d495dbc12d0535e34ddd9e16102ddccff43e023bd781649a49477/maulanashalihin/dulak"
---

# Dulak

The Banjar word for *bored* — a deliberately boring full-stack starter.

A production-shaped, full-stack boilerplate: **Hono** (HTTP) + **bun:sqlite**
(database) + **Inertia v3 / React 19** (server-driven UI with in-process SSR),
running entirely on **Bun**, with a **beUI** motion UI ([beui.dev](https://beui.dev/),
the `@beui` shadcn registry, components in `src/client/components/motion/`).
Auth (register / login / logout / forgot-password /
Google OAuth), roles, rate limiting, tus uploads, migrations, tests, and Docker
are wired end to end.

```mermaid
flowchart LR
  Browser -->|Inertia XHR / full HTML| Hono
  subgraph Bun process
    Hono -->|session, flash| Auth
    Hono -->|page payloads| InertiaAdapter
    InertiaAdapter -->|renderToString| ReactSSR
    Hono -->|SQL| bun:sqlite
  end
  ReactSSR --> Browser
  Google -->|OAuth callback| Hono
  Mail -->|reset emails| Hono
  subgraph Assets
    Bun.build --> dist
  end
```

## Philosophy

**Dulak** is the Banjar word for *bored* — the name is the philosophy. Every
choice favors the next maintainer — human or AI agent — over cleverness:
