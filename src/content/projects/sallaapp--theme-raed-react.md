---
repo: "SallaApp/theme-raed-react"
name: "theme-raed-react"
description: "A wide range of features to support your business..."
readmeQualityOk: true
url: "https://github.com/SallaApp/theme-raed-react"
language: "TypeScript"
languages: ["TypeScript", "SCSS"]
languagePcts: [78, 21]
stars: 6
forks: 8
openIssues: 8
closedIssues: 0
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2026-10-07T09:51:51Z"
lastCommitAt: "2026-11-30T11:38:43Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 75
undervaluedScore: 53
maintainers: ["ashrafreda", "fadyehabamer", "Ahmed-S-Abduallah"]
openGraphImageUrl: "https://avatars.githubusercontent.com/u/44970666?s=400&v=4"
---

# @salla.sa/theme-raed

React storefront theme starter kit for [Salla](https://salla.sa) stores —
built with TanStack Start and Vite, rendered server-side in workerd via
`@salla.sa/twilight-theme-engine`.

## Quick start

You need pnpm 10 and Node.js 22 (22.22.2 or later), 24 (24.15.0 or later) or 26+.

Scaffold a new theme with the Salla CLI:

```bash
npx @salla.sa/cli@beta theme create
```

Or work directly inside a copy of this package:

```bash
pnpm install
pnpm dev
```

Running `salla theme dev` writes a `.env` with `VITE_STORE_DOMAIN`
(defaults to the demo store), which points the dev server at your store's data,
and `VITE_TWILIGHT_URL`, the fallback twilight SDK build used only when the
store's settings don't pin a release (`theme.twilight.version`).
