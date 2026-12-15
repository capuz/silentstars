---
repo: "NIAEFEUP/tts"
name: "tts"
description: "A schedule planner open to every University of Porto student, and the official class exchange platform for L.EIC and M.EIC. Explore all the possible combinations of class schedules before the semester starts, then swap classes with classmates."
readmeQualityOk: true
url: "https://github.com/NIAEFEUP/tts"
homepage: "https://tts.niaefeup.pt"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
stars: 23
forks: 3
openIssues: 61
closedIssues: 435
watchers: 0
contributors: 60
recentReleases: 0
createdAt: "2021-02-28T15:45:35Z"
lastCommitAt: "2026-12-15T16:59:48Z"
lastReleaseAt: "2025-02-07T00:09:35Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 97
undervaluedScore: 66
maintainers: ["PedroLunet", "franpts2", "Bebaz0"]
openGraphImageUrl: "https://opengraph.githubassets.com/11481a58fbddd9761c4161b7156efefb654e79073a383c37af7c3ca8b233935f/NIAEFEUP/tts"
discussionCount: 1
---

# TTS — Time Table Selector

A platform where students can experiment with all the possible combinations of class schedules
they can pick at the start of the semester.

Made with ❤️ by [NIAEFEUP](https://ni.fe.up.pt). Production: <https://tts.niaefeup.pt>.

This repository is a **Bun workspace monorepo** with two apps and a shared package:

| Path               | Stack                                           | Dev URL               |
| ------------------ | ----------------------------------------------- | --------------------- |
| `apps/backend`     | Bun + Elysia + Prisma 8                         | http://localhost:3000 |
| `apps/frontend`    | React + Vite + Tailwind                         | http://localhost:3100 |
| `packages/sigarra` | TypeScript SDK for SIGARRA, generated with Fern | —                     |

> New here? Follow **[Quick start](#quick-start-fresh-clone)** top to bottom. For team workflow
> (branching, commits, PRs) read [`.github/CONTRIBUTING.md`](https://github.com/NIAEFEUP/tts/blob/HEAD/.github/CONTRIBUTING.md).
