---
repo: "Nekodake/TFT_Decision_Engine"
name: "TFT_Decision_Engine"
description: "A purely local 2D vision decision assistant for 《云顶之弈》 and 《金铲铲之战PC版》 S19 (zero API / no memory reading) · Official discussion group: 1051977533"
originalDescription: "面向《云顶之弈》和《金铲铲之战PC版》的S19 的纯本地 2D 视觉决策助手（零 API / 不读内存）· 官方交流群：1051977533"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Nekodake/TFT_Decision_Engine"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 58
forks: 8
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-20T01:09:02Z"
lastCommitAt: "2026-12-28T14:29:52Z"
lastReleaseAt: "2026-12-24T06:14:03Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 42
maintainers: ["Nekodake", "github-actions[bot]", "Shiqiyan330"]
openGraphImageUrl: "https://opengraph.githubassets.com/06ec99c5de59472d673c7a38c0067480b19117b6a9c463e7a328b774ca7ab396/Nekodake/TFT_Decision_Engine"
---

A purely local 2D vision decision assistant for <strong>《云顶之弈》 China / Taiwan server PC client</strong> and <strong>《金铲铲之战》 PC client (official / WeGame edition)</strong><br/>
  No paid API dependency · Does not read memory · Does not simulate keyboard or mouse input · 100% green and compliant<br/>

---

## v2.0.0 Highlights

- **Full-pipeline support for both 云 and 铲 clients**: Click **「云 / 铲」** at the top of the main window to switch (it remembers the client you last closed). Switching to the 金铲铲 client automatically applies a dedicated **black background with light blue ambient theme**, loads **dataj.cc high-tier big data + jcc.datatft.com strategy library and native in-game team codes** separately, and saves calibration parameters and custom recommendation pools separately.
- **Pixel-level 2D recognition and false-positive prevention for 金铲铲 PC**: Fully adapted to the official 金铲铲 PC client and WeGame client layouts. Output statistics use a **triple hard gate of "outer frame + bottom output / damage taken / shield-healing 3 buttons + left gold frame dual tabs"**, plus multi-template matching for 7-cost 娑娜.
