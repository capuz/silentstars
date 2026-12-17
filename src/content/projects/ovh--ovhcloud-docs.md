---
repo: "ovh/ovhcloud-docs"
name: "ovhcloud-docs"
description: "New GitHub repository for the OVHcloud public documentation"
readmeQualityOk: true
url: "https://github.com/ovh/ovhcloud-docs"
language: "MDX"
languages: ["MDX"]
languagePcts: [78]
stars: 39
forks: 81
openIssues: 10
closedIssues: 3
watchers: 4
contributors: 124
recentReleases: 0
createdAt: "2026-05-19T14:45:22Z"
lastCommitAt: "2026-12-17T11:22:18Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 84
undervaluedScore: 43
maintainers: ["Jessica41", "BrenKt", "SR-OVH-US"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b0ae5386846d3a8b7db8a865b53519cb48320b59e837c6c22009861ba496926/ovh/ovhcloud-docs"
---

# OVHcloud Guides

Documentation site for OVHcloud built with [Rspress](https://rspress.dev/) v2.
Serves 7 locales (fr, en, de, es, it, pl, pt) with 9500+ MDX pages.

> Coming from [ovh/docs](https://github.com/ovh/docs)? See [CONTRIBUTING.md](https://github.com/ovh/ovhcloud-docs/blob/HEAD/CONTRIBUTING.md) for what changed (folder layout, frontmatter, MDX, images, links).

## Prerequisites

- Node.js 24+
- pnpm

## Quick Start

```bash
pnpm install
pnpm dev          # Start dev server
pnpm build        # Production build (all locales)
pnpm preview      # Preview production build
```

## Development

### Locale Selection

By default, `pnpm dev` serves **fr** and **en** locales only (for performance).
Use the `DEV_LOCALES` environment variable to control which locales are active:

```bash
DEV_LOCALES=fr pnpm dev          # French only (fastest)
DEV_LOCALES=fr,en,de pnpm dev    # French, English, German
DEV_LOCALES=fr,en pnpm dev       # French + English (default)
```

Only active locales have their content compiled, sidebar generated, and routes registered.
This significantly reduces SSR time on the large MDX codebase.
