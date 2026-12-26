---
repo: "XinLinYu/silver-palace-map-companion"
name: "silver-palace-map-companion"
description: "Silver Palace full-collectible map assistant | Silver Palace interactive map companion"
originalDescription: "白银之城全收集地图助手 | Silver Palace interactive map companion"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/XinLinYu/silver-palace-map-companion"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [50, 39]
topics: ["silver-palace", "tauri", "windows", "collectibles-map", "silver-palace-map", "baiyinzhicheng", "interactive-map", "minimap", "overlay", "silverpalace"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-12-22T02:40:15Z"
lastCommitAt: "2026-12-26T10:26:39Z"
lastReleaseAt: "2026-12-26T10:27:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 29
maintainers: ["XinLinYu"]
openGraphImageUrl: "https://opengraph.githubassets.com/32da9f330ed821ad470de71b9b62c4e3691d666d6369c93ea476e55d853f249f/XinLinYu/silver-palace-map-companion"
discussionCount: 0
---

A full-collectible map assistant made for Windows players of 《白银之城 / 白銀之城 (Silver Palace)》<br />

> **Tip**
>
> If you find it useful, feel free to click the **⭐ Star** button in the top right to support it, so more Silver Palace players can find it~

---

## v1.3.3 Release Notes

- **Map Data and New Collectibles**: Adapted to the new compressed table format of the upstream community map (Gucia Library v1.0.3), while remaining compatible with the older format. Added icons, categories, and height annotations for 3 new collectible types: special collectibles, archive collections, and street gossip.
- **Update Fallback and Cache Protection**: Online sync first validates all points and basemap magic numbers in a temporary directory, and automatically backs up the old cache before committing. When encountering network errors, mirror error pages, or corrupted cache, it automatically falls back to locally available data without affecting normal use.
- **Silent Updates and Bubble Notifications**: Map data is now downloaded silently in the background and staged, no longer interrupting with pop-ups.
