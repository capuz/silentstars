---
repo: "gaoyang/codex-powertools"
name: "codex-powertools"
description: "A local usage dashboard and interaction animation enhancement tool built for the Codex desktop app"
originalDescription: "为 Codex 桌面端打造的本机用量看板与交互动效增强工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/gaoyang/codex-powertools"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-01T15:13:22Z"
lastCommitAt: "2026-12-14T00:37:12Z"
lastReleaseAt: "2026-12-14T10:05:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 54
maintainers: ["gaoyang"]
openGraphImageUrl: "https://opengraph.githubassets.com/74aa474398416421f85540f226e68a19138fcdf14cc8486622c7991282898b49/gaoyang/codex-powertools"
---

# Codex Powertools

**A local usage dashboard and interaction animation enhancement tool built for the Codex desktop app**

**Simplified Chinese** | [English](https://github.com/gaoyang/codex-powertools/blob/HEAD/README.en.md)

---

## Introduction

**Codex Powertools** uses only the Node.js standard library (zero third-party dependencies). It attaches lightweight to the Codex desktop app via CDP through the local loopback address (`127.0.0.1`) and uploads no data:

- **Usage dashboard**: View local token usage, input cache hit rate, hourly activity heatmap, model and project distribution, request details for the past 31 days, and 5-hour / weekly quota snapshots (with an optional switch that automatically turns on the next round when the 5-hour quota expires).
- **Input box and sidebar glow**: While Codex is working, displays an edge glow on the input box and session animations in the sidebar. Supports multiple built-in color schemes, custom palettes, and independent speed control.
- **Pixel tide**: An optional input box animation in which pixels move with the cursor and flow into the send button. You can interactively preview the input box animation in the appearance settings.
