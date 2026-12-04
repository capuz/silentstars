---
repo: "jhomra21/daw-browser-convex"
name: "daw-browser-convex"
description: "Collaborative Realtime Browser DAW"
readmeQualityOk: true
url: "https://github.com/jhomra21/daw-browser-convex"
homepage: "https://daw-browser-convex.jhonra121.workers.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-09-19T21:08:20Z"
lastCommitAt: "2026-12-04T04:42:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 81
maintainers: ["jhomra21"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1060400434/11103b44-08a6-4e5a-b342-b114b038e79c"
---

# DAW Browser Convex

**Last updated: 2026-08-26**

DAW Browser Convex is a local-first digital audio workstation. The browser runs the portable editor and Web Audio engine. The Electron app adds native audio, local host control, and VST3 support on macOS. Cloud projects use Convex and Cloudflare for sharing, realtime state, assets, backups, and exports.

The project follows Ableton-style interaction patterns. Browser, cloud, desktop, native audio, and automation code have separate owners so one layer does not quietly become the API for another.

## What changed recently

PR #47 replaced the old collection of control paths with one model-independent project-control system. It also finished the authenticated desktop adapter and the packaged VST3 lifecycle.

[Read the full change record](https://github.com/jhomra21/daw-browser-convex/blob/HEAD/docs/changes/2026-08-26-model-independent-control-platform.md). It covers the 132-commit merge, the bugs found during packaged testing, the runtime evidence, and the compatibility decisions that stayed in place.

For current behavior, start with these docs:
