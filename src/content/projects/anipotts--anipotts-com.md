---
repo: "anipotts/anipotts.com"
name: "anipotts.com"
description: "my website"
readmeQualityOk: true
url: "https://github.com/anipotts/anipotts.com"
homepage: "https://anipotts.com"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [72, 20]
topics: ["astro", "cloudflare", "portfolio", "typescript"]
stars: 5
forks: 0
openIssues: 6
closedIssues: 34
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-01T20:50:48Z"
lastCommitAt: "2026-12-26T20:41:37Z"
lastReleaseAt: "2026-03-29T20:33:39Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 82
maintainers: ["anipotts", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b61236ecbb97fec015da3cc01240a1d2120c112dba29be33ce9bbc70a0dd8a4/anipotts/anipotts.com"
---

# anipotts.com

Ani's public website and private admin, both built with Astro and deployed to Cloudflare Workers.

## Development

Use Node 24.19.0 and pnpm 10.5.2.

```bash
pnpm install --frozen-lockfile
pnpm dev:www
pnpm dev:admin
pnpm dev:status
```

Use `pnpm dev:status` for this checkout’s URLs. The canonical review checkout and
public URL are recorded in [the integration lane](https://github.com/anipotts/anipotts.com/blob/HEAD/docs/local-integration-preview.md).
Preserve its managed admin review preview on http://localhost:4311/ while review is active.
See [local development](https://github.com/anipotts/anipotts.com/blob/HEAD/docs/local-development.md).
