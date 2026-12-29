---
repo: "seo-rii/ttl"
name: "ttl"
description: "alTernative TimetabLe for KAISTians"
readmeQualityOk: true
url: "https://github.com/seo-rii/ttl"
homepage: "https://ttl.seorii.page"
language: "TypeScript"
languages: ["TypeScript", "Svelte"]
languagePcts: [55, 39]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2024-06-30T17:15:54Z"
lastCommitAt: "2026-12-29T05:32:46Z"
lastReleaseAt: "2024-07-01T02:57:47Z"
status: "thriving"
tags: []
healthScore: 89
undervaluedScore: 78
maintainers: ["claude", "seo-rii"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3434ed6bef4aae74a6f353be67e954fca24db32250c8cb353da40458c9c9038/seo-rii/ttl"
---

# kaist/TTL

KAIST timetable planner built with SvelteKit 3, Svelte 5 and [nunui](https://www.npmjs.com/package/nunui).

## Requirements

- Node.js 22.18 or newer, see `.node-version` (tests and the crawler load TypeScript natively)
- pnpm

## Development

```bash
pnpm install
pnpm dev          # start the dev server
pnpm test         # unit tests for src/lib and the crawler (node:test)
pnpm check        # svelte-check / TypeScript
pnpm build        # crawl the current semesters, then build
```
