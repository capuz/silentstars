---
repo: "steipete/demark-landing"
name: "demark-landing"
description: "Website for Demark Markdown Parser"
readmeQualityOk: true
url: "https://github.com/steipete/demark-landing"
homepage: "https://demark.md"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [70]
topics: ["markdown", "parser", "swift", "website"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-06-09T04:49:58Z"
lastCommitAt: "2026-12-21T11:02:21Z"
status: "thriving"
tags: []
healthScore: 77
undervaluedScore: 46
maintainers: ["steipete", "dependabot[bot]", "SebTardif"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b19c47f157ae5417ebe60eecbde5d0a3673141d87fae90406e15aaf9a950253/steipete/demark-landing"
---

# Demark landing page

[demark.md](https://demark.md) introduces the [Demark Swift package](https://github.com/steipete/Demark).
The page and the Swift example live in `app/page.tsx`. Check engine and platform
claims against the [package documentation](https://github.com/steipete/Demark#choose-an-engine).

## Local development

Use Node.js 22 or newer and the pnpm version pinned in `package.json`.
Next.js downloads Mona Sans from Google Fonts during the build.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

## Verification

Run `pnpm check` before opening a pull request. It builds the production site,
checks formatting and types, runs Oxlint, and starts a temporary server on a
loopback port for the HTTP smoke tests. CI runs the same checks on Node.js 24.
Use `pnpm test` to repeat the smoke tests against an existing build.
