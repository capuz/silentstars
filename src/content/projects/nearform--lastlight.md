---
repo: "nearform/lastlight"
name: "lastlight"
description: "Self-hostable, MIT Licensed, Enterprise AI Software Factory"
readmeQualityOk: true
url: "https://github.com/nearform/lastlight"
homepage: "https://lastlight.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["agent", "ai", "coding", "harness"]
stars: 54
forks: 14
openIssues: 66
closedIssues: 140
watchers: 0
contributors: 33
recentReleases: 0
createdAt: "2026-04-04T05:20:57Z"
lastCommitAt: "2026-12-16T14:45:10Z"
lastReleaseAt: "2026-06-28T14:28:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 44
maintainers: ["cliftonc", "Anima-t3d", "skazinka"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e7c56c726d9edbe2dfae1236da9bc6c0b4b8eb01ae59d3d68e64d79890fd3d9/nearform/lastlight"
discussionCount: 0
---

An AI agent that maintains GitHub repositories: triaging issues, reviewing PRs, monitoring repo health, and building features through an Architect → Executor → Reviewer development cycle.

Built on [agentic-pi](https://github.com/nearform/lastlight/tree/main/packages/agentic-pi) (workflow phases) and [`@earendil-works/pi-ai`](https://www.npmjs.com/package/@earendil-works/pi-ai) (in-process chat) with a lightweight TypeScript harness for webhook ingestion, cron scheduling, and process management. Provider-agnostic — point `LASTLIGHT_MODEL` at any `provider/model` pi-ai supports (defaults to `anthropic/claude-sonnet-5-5`).

## Monorepo layout

This repository is a **pnpm + Turborepo** workspace. The harness/server internals
now live under `apps/server/` (formerly the repo root). At a glance:
