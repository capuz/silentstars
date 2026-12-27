---
repo: "Chia1104/chia1104.dev"
name: "chia1104.dev"
description: "A modern full-stack personal website and content management system built with Next.js and Hono, featuring a monorepo architecture powered by Turborepo."
readmeQualityOk: true
url: "https://github.com/Chia1104/chia1104.dev"
homepage: "https://chia1104.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["nextjs", "tailwindcss", "typescript", "turborepo", "hono", "agent-memory", "pi-harness", "rag", "durable-workflows", "reranking"]
stars: 33
forks: 0
openIssues: 1
closedIssues: 40
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2022-04-25T10:06:45Z"
lastCommitAt: "2026-12-27T15:30:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 58
maintainers: ["Chia1104", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/485318015/26c450f3-6246-4b7d-b8a5-7a658a79989e"
discussionCount: 1
---

# Chia1104.dev

The source of [chia1104.dev](https://chia1104.dev): a personal site, its admin dashboard and the services behind them. It is a pnpm + Turborepo monorepo where new stack and architecture ideas are tried in production.

## Architecture

| App             | Stack and deployment              | Responsibility                                                   |
| --------------- | --------------------------------- | ---------------------------------------------------------------- |
| `apps/www`      | Next.js 16 on Vercel, port 3000   | Public profile, blog, projects, search and reading agent         |
| `apps/dash`     | Next.js 16 on Railway, port 3001  | Content administration, assets, writing agent and RAG operations |
| `apps/service`  | Hono on Nitro, Railway, port 3005 | Auth, database access, oRPC and AI HTTP routes                   |
| `apps/workflow` | Hono on Nitro, Railway, port 3008 | Durable workflows, indexing jobs and agent turns; one replica    |
