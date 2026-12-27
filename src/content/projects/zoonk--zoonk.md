---
repo: "zoonk/zoonk"
name: "zoonk"
description: "Type what you want to learn, do lesson 1, get a study plan."
readmeQualityOk: true
url: "https://github.com/zoonk/zoonk"
homepage: "https://zoonk.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [70]
topics: ["education", "postgres", "tailwindcss", "learning", "ai", "nextjs", "prisma", "vercel", "vercel-ai-sdk", "better-auth"]
stars: 162
forks: 14
openIssues: 14
closedIssues: 1767
watchers: 2
contributors: 6
recentReleases: 10
createdAt: "2025-01-30T16:45:53Z"
lastCommitAt: "2026-12-27T15:45:01Z"
lastReleaseAt: "2026-11-12T19:10:41Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 50
maintainers: ["ceolinwill"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/924786497/c4e2a575-9987-4265-b4fb-9ad3a131a344"
fundingLinks: ["GITHUB:https://github.com/ceolinwill"]
discussionCount: 5
---

Type what you want to learn. Your first lesson is ready in a few minutes, and a study plan follows it.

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
