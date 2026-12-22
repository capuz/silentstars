---
repo: "jasonchen520520/IDBOSS"
name: "IDBOSS"
description: "FAW-Volkswagen ID series (ICAS3 / AGL) in-car system plugin framework: install once and it keeps running. After the car is powered off, locked, and restarted, SSH, the web console, and plugins come back automatically. For personal study only; commercial use is prohibited."
originalDescription: "一汽-大众 ID 系列（ICAS3 / AGL）车机插件框架：装一次就一直活着。断电锁车再上车，SSH、网页控制台、插件自动回来。纯爱好学习，禁止商用。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jasonchen520520/IDBOSS"
language: "Java"
languages: ["Java", "Shell"]
languagePcts: [35, 33]
stars: 11
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-10T14:03:53Z"
lastCommitAt: "2026-12-22T12:55:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 69
undervaluedScore: 37
maintainers: ["jasonchen520520"]
openGraphImageUrl: "https://opengraph.githubassets.com/de2911e0dab9b7ae93447972eb84646f8efa2f3c73916fdd23c03fa6f94db9a0/jasonchen520520/IDBOSS"
---

# FAW-Volkswagen ID. In-Car Plugin Lab

Plugins, scripts, and real-vehicle test records for the **ID.3 / ID.4 X / ID.4 CROZZ** (2021–2023, ICAS3 head unit, SW 2978 / 2995 / 3001).

This repository contains **scripts, configuration, and documentation**, along with **plugin packages** (`packages/`, copyright belongs to the original authors). The `index.json` in the root directory is the online marketplace manifest for the IDBoss store and **only includes plugins that have passed real-vehicle verification**. It does not contain firmware, vendor binaries, or vehicle data.

> **Flashing carries risk; use at your own responsibility.** You are modifying the original factory head unit. If the installation fails, it may brick the unit or affect your insurance coverage. See [DISCLAIMER.md](https://github.com/jasonchen520520/IDBOSS/blob/HEAD/DISCLAIMER.md). For personal study and exchange only; commercial use is prohibited.

For the change history, see [CHANGELOG.md](https://github.com/jasonchen520520/IDBOSS/blob/HEAD/CHANGELOG.md).

---

## Start here: vehicle owners (fresh installation)

For your first installation, follow these steps in this order so you don't have to guess:
