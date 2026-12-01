---
repo: "qiudai0627/agy-usage"
name: "agy-usage"
description: "Read-only local quota & token monitor for Google Antigravity — zero dependencies, native plugin & desktop widgets."
originalDescription: "Read-only local quota & token monitor for Google Antigravity — zero dependencies, native plugin & desktop widgets."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/qiudai0627/agy-usage"
language: "Python"
languages: ["Python"]
languagePcts: [72]
topics: ["agy", "antigravity", "claude", "developer-tools", "gemini", "google-antigravity", "menubar-app", "quota-monitor", "statusline", "token-usage"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-26T04:41:01Z"
lastCommitAt: "2026-12-01T09:02:27Z"
lastReleaseAt: "2026-12-01T09:02:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 44
maintainers: ["qiudai0627"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3a56cc0b137b7cb18c1bdca7d31f3da7b7241c3a18d188188e41e3a5f624d0d/qiudai0627/agy-usage"
---

## Core Features

- **Dual-pool, four-bucket real-time pacing**: Independently tracks quota usage percentage for **Google Gemini** (`5h` + `7d`) and **Claude · GPT** (`5h` + `7d`), with second-level reset countdowns, period pacing ratios, and exhaustion predictions.
- **Coordinated desktop and terminal forms**: Provides a local web dashboard (`127.0.0.1:18420`), a macOS native notch-safe frosted-glass capsule and menu bar app, a Windows desktop mini floating window, and an adaptive terminal status bar.
- **Deep token and cache insights**: Built-in 10m-granularity burn-rate chart for the last 5h, 24h / 7d stacked trends, 7×24 activity heatmap, natural-week same-progress comparison rings, plus a per-session turn-by-turn context growth drawer and CSV export.
- **Redacted report cards and smart alerts**: Built-in 2× HD redacted report share card generator (`Light · Clear · Dark`), supports deduplicated 80% / 95% threshold warnings and quota-recovery desktop notifications.
