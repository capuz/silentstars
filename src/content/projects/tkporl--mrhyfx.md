---
repo: "TKPORL/mrhyfx"
name: "mrhyfx"
description: "Tsinho Butter Site - Daily Updated Butter Games · PC + Android · Localized Compilation"
originalDescription: "Tsinho黄油站-每日更新黄油游戏 · PC + 安卓 · 汉化整合"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/TKPORL/mrhyfx"
homepage: "https://tkporl.github.io/mrhyfx"
language: "HTML"
languages: ["HTML"]
languagePcts: [98]
topics: ["acg", "adult-game", "android-game", "eroge", "galgame", "game-collection", "pc-game", "rpg", "slg", "visual-novel"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-11T00:02:51Z"
lastCommitAt: "2026-12-07T10:33:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 49
maintainers: ["TKPORL"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c9d6be699e0371d7ad81663edfd7dfb5897bc0981256f55928afa6d963e8b88/TKPORL/mrhyfx"
---

# Tsinho 黄油站

**👉 Visit the site: [Tsinho黄油站](https://tkporl.github.io/mrhyfx/)** —— Daily-updated butter games · PC + Android · Localized compilation

> This repository only stores pages and data; to browse, please visit the URL above directly.

## Structure

- `index.html` — Home page: daily sharing list (one entry per date; click to enter that day's page)
- `8.10.html` — Daily sharing page (original 幕布 export style)
- `Tsinhoht.html` — Admin backend: publish/edit/delete posts online, comment management, link configuration (auto-commits to GitHub)
- `assets/<日期>/` — Localized game cover images
- `games.json` — Parsed data for the latest issue
- `links.json` — Top navigation / bottom collection button link configuration
- `counts.json` — Daily game count overrides (e.g. `{"8.10": 92}`)
- `titles.json` — Post title overrides (filename → display title, e.g. `{"8.10": "8.10黄油 92款（PC+安卓）"}`)
- `pins.json` — Pinned post list (array, e.g.
