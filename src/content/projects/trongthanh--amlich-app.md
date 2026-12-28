---
repo: "trongthanh/amlich.app"
name: "amlich.app"
description: "Code for amlich.app and <lunar-cal> custom element. A Lunisolar calendar."
readmeQualityOk: true
url: "https://github.com/trongthanh/amlich.app"
homepage: "https://amlich.app"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [62, 29]
topics: ["custom-element", "lunar-calendar", "lunisolar-calendar", "web-component"]
stars: 15
forks: 3
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2024-01-21T16:14:22Z"
lastCommitAt: "2026-12-28T13:33:00Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 36
maintainers: ["trongthanh", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1071edc17ca1f403c4fc4da1918caa3a766564f22e54cf15d3399b48468f84a/trongthanh/amlich.app"
---

# amlich.app

Code for <a href="https://amlich.app">amlich.app</a> (Vietnamese Lunisolar Calendar PWA)

## Requirements

- **Node.js** 24+ (see `.nvmrc`)
- **pnpm** 12+ (`corepack enable` or `npm i -g pnpm`)

## Developing

### Web Calendar (`src/index.html`)

```bash
pnpm install      # Install dependencies
pnpm dev          # Start Vite dev server on port 8080
pnpm build        # Build for production → dist/
pnpm preview      # Preview the built site locally
pnpm test         # Run unit tests (Vitest)
pnpm lint         # Lint source files (oxlint)
pnpm format       # Format source files (oxfmt)
pnpm format:check # Check formatting without writing
```

**Deep Linking & URL Navigation**

The calendar supports bookmarkable URLs for specific solar and lunar dates:

```
https://amlich.app/                  # Today's date
https://amlich.app/2025-04-26        # Solar date: April 26, 2025
https://amlich.app/l2026-10-03       # Lunar date: 3 Tháng 10, 2026
```

- When you select a date in the calendar, the URL updates automatically
- Browser back/forward buttons navigate through previously viewed dates
- URLs are shareable and load the specific date on initial page load
