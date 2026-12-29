---
repo: "lupinum-dev/better-convex"
name: "better-convex"
description: "Convex integration for Nuxt with SSR, real-time subscriptions, and authentication."
readmeQualityOk: true
url: "https://github.com/lupinum-dev/better-convex"
homepage: "https://better-convex.lupinum.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["authentication", "better-auth", "convex", "nuxt", "nuxt-module", "realtime", "ssr", "vue"]
stars: 34
forks: 2
openIssues: 1
closedIssues: 43
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-12-30T09:11:06Z"
lastCommitAt: "2026-12-29T08:04:17Z"
lastReleaseAt: "2026-01-14T14:31:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 58
maintainers: ["Mat4m0", "github-actions[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/81000fbcf8cc07487483f88927db441edc5a8578bdeb00a1865ac71df60420c1/lupinum-dev/better-convex"
---

> **Note**
>
> Better Convex is not related to the unscoped npm package `better-convex` (now kitcn). Our packages are `@lupinum/better-convex-*`, and the command is `better-convex-nuxt`. Do not run `npx better-convex`.

> **Warning**
>
> Read the [changelog](https://github.com/lupinum-dev/better-convex/blob/HEAD/CHANGELOG.md) before every upgrade. The authentication component cannot reuse the database of another Better Auth integration. Start it with a fresh component.

## Why use Better Convex?

[Convex](https://convex.dev) is a backend with a realtime database. Its queries push new results to the browser when data changes. Better Convex connects Convex to Nuxt and Vue:
