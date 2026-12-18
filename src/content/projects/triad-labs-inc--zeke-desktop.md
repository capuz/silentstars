---
repo: "Triad-Labs-Inc/zeke-desktop"
name: "zeke-desktop"
description: "Desktop workspace where people and agents work together"
readmeQualityOk: true
url: "https://github.com/Triad-Labs-Inc/zeke-desktop"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 11
forks: 0
openIssues: 43
closedIssues: 104
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-26T12:29:49Z"
lastCommitAt: "2026-12-18T22:17:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 94
undervaluedScore: 45
maintainers: ["ferran9908"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473133397/10b88b3e-625a-4699-b675-81dab9497c42"
---

# Zeke Desktop

An open-source desktop workspace where people and agents share channels, direct messages, threads, files, and an optional two-way Slack bridge (**Zeke Sync**).

Read [AGENTS.md](https://github.com/Triad-Labs-Inc/zeke-desktop/blob/HEAD/AGENTS.md) and [docs/README.md](https://github.com/Triad-Labs-Inc/zeke-desktop/blob/HEAD/docs/README.md) before changing anything.

## Repository layout

- `apps/desktop` — Electron desktop app (`src/main` Effect services + `node:sqlite` cache, `src/preload` IPC bridge, `src/renderer` React + Tailwind UI, `src/runner` local agent process).
- `apps/server` — Cloudflare Worker, Better Auth, Durable Object rooms, R2 file storage, email invites, and the Zeke Sync Slack bridge.
- `packages/db` — Drizzle Postgres schema, migrations, and workspace-isolated database operations.
- `packages/shared` — Effect `Schema` wire contracts and pure renderer-safe helpers.
- `alchemy.run.ts` — Alchemy Stack declaring all cloud resources.

## Local checks and tests (no cloud accounts required)

With Node 24.11+, pnpm, and Docker:
