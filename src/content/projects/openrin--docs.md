---
repo: "openRin/docs"
name: "docs"
description: "🪶 Docs for Rin"
readmeQualityOk: true
url: "https://github.com/openRin/docs"
homepage: "https://docs.openrin.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2024-07-09T11:57:41Z"
lastCommitAt: "2026-12-18T09:52:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 70
maintainers: ["OXeu"]
openGraphImageUrl: "https://opengraph.githubassets.com/765d6663c5808d398b1ad1a6d3b4a4969fb07197df3e4311d5458426230142a1/openRin/docs"
---

# Rin Documentation Site (`openRin/docs`)

This repository contains the version manifest (`versions.json`), sync script (`scripts/sync-docs.ts`), and `@openrin/ssg` configuration (`ssg.config.ts`) used to build the multi-version bilingual Rin documentation site.

All Markdown documentation lives in [`openRin/Rin`](https://github.com/openRin/Rin) and is fetched at build time from the exact commit SHAs pinned in `versions.json`.

## Updating a Version

Edit `versions.json` with the target version name and `openRin/Rin` commit SHA:

```json
{
  "version": "v1",
  "commit": "<commit-sha>",
  "docsPath": "docs",
  "layout": "locale-bcp47"
}
```

## Local Preview

```bash
bun install
bun run dev
```

Or build the static site into `doc_build/`:

```bash
bun run build
```
