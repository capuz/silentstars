---
repo: "steipete/steipete.me"
name: "steipete.me"
description: "My personal website."
readmeQualityOk: true
url: "https://github.com/steipete/steipete.me"
homepage: "https://steipete.me"
language: "JavaScript"
languages: ["JavaScript", "Astro", "TypeScript"]
languagePcts: [42, 30, 23]
topics: ["personal", "website"]
stars: 450
forks: 180
openIssues: 0
closedIssues: 3
watchers: 9
contributors: 5
recentReleases: 0
createdAt: "2025-04-26T23:37:36Z"
lastCommitAt: "2026-12-22T20:16:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 92
undervaluedScore: 32
maintainers: ["steipete", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/80ffbf2aca54f1fc9b102cf2cd43e9109e45dc26d2fe00c4d3404b9041c2ccf0/steipete/steipete.me"
---

# steipete.me

[Peter Steinberger’s site](https://steipete.me) uses Astro and Tailwind CSS. [steipete.md](https://steipete.md) serves the same posts as Markdown.

## Development

Use Node 24 or newer. Run `corepack enable` to use the pnpm version pinned in `package.json`. Node 25 and later omit Corepack. On current Node 26, install it first with `npm install --global corepack@0.37.0`.

| Command | What it does |
| --- | --- |
| `pnpm install --frozen-lockfile` | Install the locked dependencies |
| `pnpm run dev` | Serve the site at `localhost:4321` |
| `pnpm run check` | Check formatting and lint |
| `pnpm exec astro check` | Check Astro and TypeScript sources |
| `pnpm run test` | Run unit tests |
| `pnpm run build` | Build the static site and Pagefind search index in `dist/` |
| `pnpm run preview` | Serve the last production build |
| `pnpm run build:check` | Run Astro checks, unit tests, the build and artifact tests |

Run `pnpm run check` and `pnpm run build:check` before submitting changes. Test search in the production preview. Social images use the bundled IBM Plex Mono fonts from `@ibm/plex-mono`.
