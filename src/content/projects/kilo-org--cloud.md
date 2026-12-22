---
repo: "Kilo-Org/cloud"
name: "cloud"
description: "Kilo Cloud monorepo"
readmeQualityOk: true
url: "https://github.com/Kilo-Org/cloud"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 26
forks: 39
openIssues: 55
closedIssues: 578
watchers: 0
contributors: 60
recentReleases: 9
createdAt: "2026-01-29T10:50:11Z"
lastCommitAt: "2026-12-22T12:42:02Z"
lastReleaseAt: "2026-09-28T18:44:18Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "fork_magnet"]
healthScore: 98
undervaluedScore: 73
maintainers: ["kilo-kwf-publisher[bot]", "chrarnoldus", "iscekic"]
openGraphImageUrl: "https://avatars.githubusercontent.com/u/201822503?s=400&v=4"
---

# Kilo Code — Cloud

Monorepo for the Kilo Code cloud platform: the web app, Cloudflare Worker services, and shared packages.

## Repository structure

```
apps/
  web/            Next.js web application (Vercel)
  mobile/         React Native mobile app
  storybook/      Component playground
services/         Cloudflare Worker services (KiloClaw, Cloud Agent, etc.)
packages/         Shared libraries (db, trpc, worker-utils, etc.)
dev/              Local development tooling (tmux dashboard, docker-compose, env sync)
scripts/          CI and one-off scripts
```

## Getting started

See [DEVELOPMENT.md](https://github.com/Kilo-Org/cloud/blob/HEAD/DEVELOPMENT.md) for the full local setup guide — prerequisites, database, environment variables, and common commands.

Quick start (assuming prerequisites are installed):

```bash
git clone git@github.com:Kilo-Org/cloud.git
cd cloud
nvm install && nvm use
pnpm install
pnpm dev:setup-env
pnpm test:db
pnpm dev:start
```

`pnpm dev:setup-env` generates local-only configuration without Vercel or provider credentials. Add sandbox credentials to `.env.local` only for the integration you are testing.
