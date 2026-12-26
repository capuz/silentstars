---
repo: "skillrecordings/products"
name: "products"
description: "🎧  Skill Recordings products and core-libs"
readmeQualityOk: true
url: "https://github.com/skillrecordings/products"
homepage: "https://badass.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["typescript", "monorepo", "library", "nextjs", "react"]
stars: 397
forks: 35
openIssues: 0
closedIssues: 120
watchers: 7
contributors: 25
recentReleases: 0
createdAt: "2021-08-06T20:19:43Z"
lastCommitAt: "2026-12-26T20:41:10Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 39
maintainers: ["shitratgit[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b26726ad6d4eb0be76d2f891568a3b33ce68febb8bd6b4196919ff6eed064f1/skillrecordings/products"
---

# Skill Recordings Projects

This is an exploratory project using Turborepo and pnpm to create a monorepo working environment for multiple applications and a shared common core library (or set of libraries.

## Get Started

You'll need [PNPM](https://twitter.com/pnpmjs) installed.

pnpm is used here based on [significant performance gains](https://twitter.com/jaredpalmer/status/1422574985323950083?s=20) reported by Jared Palmer from a customer.

install pnpm:

```bash
npm i pnpm@latest -g
```

Install all dependencies (all apps and packages) and build all apps and packages

```bash
pnpm install
pnpm build
```

This will build (and cache) the library packages and applications.

You can start an app or package for development:

```bash
cd apps/{{appname}} && pnpm dev
```

```bash
cd packages/{{packagename}} && pnpm dev
```

## Adding a Project to Vercel

The build command needs to be scoped to the specific project so we aren't building all of the repos for every single run. The `-w` flag runs pnpm in the root of the project so all projects are built.

`build`:

The entire repo, all apps and dependencies

```bash
pnpm -w build
```
