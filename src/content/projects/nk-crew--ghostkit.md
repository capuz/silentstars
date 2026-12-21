---
repo: "nk-crew/ghostkit"
name: "ghostkit"
description: "Create engaging websites using over 25 advanced blocks featuring motion effects, smooth animations, and robust extensions."
readmeQualityOk: true
url: "https://github.com/nk-crew/ghostkit"
homepage: "https://www.ghostkit.io/"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [65, 29]
topics: ["animation", "blocks", "effects", "gutenberg", "motion", "wordpress"]
stars: 170
forks: 33
openIssues: 0
closedIssues: 142
watchers: 8
contributors: 10
recentReleases: 5
createdAt: "2018-03-27T09:53:22Z"
lastCommitAt: "2026-12-21T19:45:26Z"
lastReleaseAt: "2026-12-13T09:22:19Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 50
maintainers: ["nk-o", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f115df14feb83710ff9c20390a3399528340fd398138634d6e4caffd0ccdf47e/nk-crew/ghostkit"
fundingLinks: ["CUSTOM:https://www.ghostkit.io/pricing/"]
---

## Overview

Ghost Kit enhances the WordPress editing experience with a comprehensive collection of blocks and extensions. Key features:

- 🧱 25+ Advanced Blocks
- ⚡ Motion Effects & Animations
- 🎨 Typography & Color Customization
- 📱 Responsive Design Tools
- 🛠️ Extended Core Blocks
- 📝 Rich Content Formatting

## Development

### Prerequisites

- PHP >= 8.3
- Node.js 26 LTS
- Composer >= 2.0

### Getting Started

Install [pnpm](https://pnpm.io/installation), then run `pnpm install` and `pnpm run build` in a fresh checkout. Git tracks the sources.
Both `pnpm run zip` and `pnpm run build:prod` regenerate translations and assets, then check the release archive.

### Development Commands

```bash
# Start development with file watcher
pnpm run dev

# Build for development
pnpm run build

# Build for production (with zip file)
pnpm run build:prod
```

### Code Quality

```bash
# Linting
pnpm run lint:php    # Check PHP code
pnpm run lint:js     # Check JavaScript code
pnpm run lint:css    # Check CSS code

# Auto-fixing
pnpm run format:php  # Fix PHP code
pnpm run format:js   # Fix JavaScript code
pnpm run format:css  # Fix CSS code
```
