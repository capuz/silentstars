---
repo: "Isfhan/burger-api"
name: "burger-api"
description: "AI-native. Bun-fast. Type-safe. A file-based API framework for Bun, built for you and your coding agent."
readmeQualityOk: true
url: "https://github.com/Isfhan/burger-api"
homepage: "https://burger-api.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["agent-skills", "agents-md", "ai-agents", "ai-native", "api-framework", "bun", "openapi", "typescript", "file-based-routing", "mcp"]
stars: 170
forks: 11
openIssues: 1
closedIssues: 15
watchers: 6
contributors: 4
recentReleases: 4
createdAt: "2025-02-15T05:57:01Z"
lastCommitAt: "2026-12-18T22:21:18Z"
lastReleaseAt: "2026-11-26T06:48:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 48
maintainers: ["Isfhan"]
openGraphImageUrl: "https://opengraph.githubassets.com/985d6c602ea1b993326475d19201d1868385facd36374ecfeab279e4c0da5fda/Isfhan/burger-api"
discussionCount: 2
---

### AI-native. Bun-fast. Type-safe.

A file-based API framework for Bun, built for you and your coding agent.

[**Docs**](https://burger-api.com/docs) &nbsp;•&nbsp;
[Quick start](#quick-start) &nbsp;•&nbsp;
[Built for coding agents](#built-for-coding-agents) &nbsp;•&nbsp;
[Examples](https://github.com/Isfhan/burger-api/blob/HEAD/packages/burger-api/examples) &nbsp;•&nbsp;
[Discussions](https://github.com/Isfhan/burger-api/discussions)

> **Note**
>
> **1.0.0-beta is a new BurgerAPI**, rebuilt from the ground up. Coming from
> `burger-api@0.9.7`? Read the [migration guide](https://burger-api.com/docs/migration).
> What is new: the [beta release post](https://burger-api.com/blog/burger-api-v1.0.0-beta-release).

## Quick start

```bash
bunx @burger-api/cli create my-api
cd my-api
bun run dev
```

Open http://localhost:4000/docs for your live API docs.

## Folders are routes

```text
src/api/
└── users/
    └── [id]/
        ├── route.ts    GET /api/users/:id
        └── schema.ts   validates params and query
```
