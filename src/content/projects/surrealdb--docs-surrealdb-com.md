---
repo: "surrealdb/docs.surrealdb.com"
name: "docs.surrealdb.com"
description: "The documentation for SurrealDB, built with Vike, React, and Mantine"
readmeQualityOk: true
url: "https://github.com/surrealdb/docs.surrealdb.com"
homepage: "https://surrealdb.com/docs/surrealdb"
language: "MDX"
languages: ["MDX", "HTML"]
languagePcts: [40, 39]
topics: ["documentation", "openapi", "surrealdb", "vector-database", "vector-search", "astro", "agent-memory", "vike"]
stars: 124
forks: 214
openIssues: 2
closedIssues: 303
watchers: 15
contributors: 155
recentReleases: 0
createdAt: "2019-12-13T10:39:36Z"
lastCommitAt: "2026-12-16T01:07:09Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 55
maintainers: ["Dhghomon", "ssttuu", "macjuul"]
openGraphImageUrl: "https://opengraph.githubassets.com/4146fc6ca71b653118ff7f7286bc171d5971d20ccf7a581f6abf2a96039ae722/surrealdb/docs.surrealdb.com"
---

&nbsp;
    &nbsp;
    &nbsp;
    &nbsp;

    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;
    &nbsp;

## Contents

- [Getting started](#getting-started)
- [Commands](#commands)
- [Before you open a pull request](#before-you-open-a-pull-request)
- [What CI checks](#what-ci-checks)
- [Writing documentation](#writing-documentation)
- [Tested examples](#tested-examples)
- [Labs](#labs)
- [File structure](#file-structure)

## Getting started

The site is built with [Vike](https://vike.dev/) and React, and its pages are Markdown and MDX files in `src/content`. You need [Bun](https://bun.sh/) 1.3 or later, and Node.js 24 for the build.

```bash
git clone https://github.com/surrealdb/docs.surrealdb.com.git
cd docs.surrealdb.com
bun install
bun run dev
```

The development server runs at [http://localhost:4321/docs](http://localhost:4321/docs) and reloads as you edit a page.
