---
repo: "HadiHz88/stack88"
name: "stack88"
description: "Full-stack TypeScript monorepo starter: NestJS API, React + Vite web app with a Tauri desktop shell, Expo mobile app and Astro site, sharing Zod contracts, auth, i18n and code generators."
readmeQualityOk: true
url: "https://github.com/HadiHz88/stack88"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["astro", "better-auth", "boilerplate", "drizzle-orm", "expo", "fullstack", "monorepo", "nestjs", "pnpm", "react"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-08-26T12:33:55Z"
lastCommitAt: "2026-12-24T12:35:25Z"
lastReleaseAt: "2026-12-07T09:20:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 51
maintainers: ["HadiHz88", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/06599922f76684afab5592fddc7f84b17c0a86eb82176e1cc24eebeaa18bdf74/HadiHz88/stack88"
---

# stack88

**Full-stack TypeScript: four apps, one set of rules.** A NestJS API, a React web app with a Tauri
desktop shell, an Expo mobile app and an Astro site share Zod contracts, auth, i18n and UI, while
lint rules, dependency boundaries and code generators keep them consistent as the codebase grows,
whoever (or whatever) writes the code.

Start from GitHub's **Use this template** button:
[Using this template](#using-this-template) walks through it.

A TypeScript monorepo template: several independently deployable applications on one pnpm workspace,
sharing Zod contracts, REST endpoint descriptors, i18n catalogs, and tool presets through
`packages/*`. There is no product in here yet. Each app is the smallest working version of its stack
— routing, auth, database, cache, mail, storage, i18n — wired to the same conventions, quality bar,
and CI so a feature can start in any of them without first deciding on infrastructure.
