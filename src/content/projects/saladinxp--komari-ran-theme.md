---
repo: "saladinxp/komari-ran-theme"
name: "komari-ran-theme"
description: "岚 — A precision-machined theme for Komari probe panel"
originalDescription: "岚 — A precision-machined theme for Komari probe panel"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/saladinxp/komari-ran-theme"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 104
forks: 13
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-25T16:23:48Z"
lastCommitAt: "2026-12-25T08:24:24Z"
lastReleaseAt: "2026-05-26T05:10:08Z"
status: "thriving"
tags: []
healthScore: 58
undervaluedScore: 15
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/41f79cbb519c34a7a9905d622981981d5090da7a051dbc8d720f4362f91a48cc/saladinxp/komari-ran-theme"
---

# 岚 (Ran) · Komari Probe Theme

> A Komari probe panel theme with a precision-machined, hi-fi gear feel
> Precision-machined hi-fi gear, rendered as a server monitoring panel.

## Pages

Live site: [**obsr.net**](https://obsr.net)

### Overview

The top row shows 4 key figures (online / upload / download / cumulative traffic), followed by a compact grid of node cards. It supports `GRID/ROW` and `COMPACT/FULL` view toggles, and filtering by group and status. On first visit, a **visitor info card** pops up in the bottom-right corner (IP / geolocation / ISP / risk level, plus a focus map). It appears only once per session and can be disabled in the backend.

### Nodes

Sort by NAME / REGION / CPU / MEM / DISK / LOAD / NET / EXPIRE. `DEFAULT` respects the drag order set in the Komari backend (weight field).

### Traffic

Cumulative traffic, upload/download, and real-time throughput, plus network-wide traffic trends (1H / 6H / 24H / 7D) and a Top Talkers ranking (`TOTAL / TX / RX / LIVE`).
