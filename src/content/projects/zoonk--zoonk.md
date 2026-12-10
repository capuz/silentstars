---
repo: "zoonk/zoonk"
name: "zoonk"
description: "Turn your goal into a daily learning plan"
readmeQualityOk: true
url: "https://github.com/zoonk/zoonk"
homepage: "https://zoonk.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [69]
topics: ["education", "postgres", "tailwindcss", "learning", "ai", "nextjs", "prisma", "vercel", "vercel-ai-sdk", "better-auth"]
stars: 158
forks: 14
openIssues: 318
closedIssues: 1156
watchers: 2
contributors: 6
recentReleases: 10
createdAt: "2025-01-30T16:45:53Z"
lastCommitAt: "2026-12-10T18:43:12Z"
lastReleaseAt: "2026-11-12T19:10:41Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 48
maintainers: ["ceolinwill"]
openGraphImageUrl: "https://opengraph.githubassets.com/ccd9b960aef89a1f65f3b1cc5116f35b65493f67faceb380544d3bae1a6443f4/zoonk/zoonk"
fundingLinks: ["GITHUB:https://github.com/ceolinwill"]
discussionCount: 4
---

Tell us your goal in your own words. Zoonk plans every day until your date, with lessons, practice and reviews shaped by it.

## Table of Contents

- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Local Development](#local-development)
- [Reporting bugs](#reporting-bugs)
- [Suggesting features](#suggesting-features)
- [Supporters](#supporters)

## Getting Started

### Prerequisites

- Node.js v26
- pnpm v12
- PostgreSQL v18, running on this machine

pnpm downloads the Node.js the scripts run on, so any Node.js that runs pnpm 12 will do. We recommend [mise](https://mise.jdx.dev/) for both. On macOS, install PostgreSQL with `brew install postgresql@18 && brew services start postgresql@18` and put `$(brew --prefix postgresql@18)/bin` on your `PATH`. On a Linux machine or a cloud agent, `bash scripts/cloud/setup.sh` installs all three ([cloud agents](https://github.com/zoonk/zoonk/blob/HEAD/.agents/guides/cloud-agents.md)).
