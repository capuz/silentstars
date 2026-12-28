---
repo: "Leon-Ning-san/SimRegion"
name: "SimRegion"
description: "Root-free modification of Android SIM country ISO codes · Adapted for Android 17+ and safe dual-SIM restore · Hardware-spec-sheet aesthetics + AI-native audit CLI | No-root SIM country ISO override for Android 17+ via Shizuku."
originalDescription: "免 Root 修改 Android SIM 国家码 · 适配 Android 17+ 与双卡安全还原 · 硬件规格书美学 + AI 原生审计 CLI | No-root SIM country ISO override for Android 17+ via Shizuku."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Leon-Ning-san/SimRegion"
language: "Kotlin"
languages: ["Kotlin", "Java"]
languagePcts: [64, 22]
topics: ["ai-native", "android", "android-17", "apk-security", "carrier-config", "dual-sim", "jetpack-compose", "kotlin", "no-root", "shizuku"]
stars: 29
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-12-27T04:39:02Z"
lastCommitAt: "2026-12-28T14:39:02Z"
lastReleaseAt: "2026-12-27T05:20:37Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 11
maintainers: ["Leon-Ning-san"]
openGraphImageUrl: "https://opengraph.githubassets.com/5de6061839a85a37a42776b0942c36334b92fa5a72bf4601af5d7303de636011/Leon-Ning-san/SimRegion"
---

# SimRegion 

**Root-free modification of Android SIM country codes · A hardware-spec-level tool for Android 17+ and strict ROMs**

**Simplified Chinese** · [English](https://github.com/Leon-Ning-san/SimRegion/blob/HEAD/README.en.md) · [AI Agent Entry (CLAUDE.md)](https://github.com/Leon-Ning-san/SimRegion/blob/HEAD/CLAUDE.md)

*No bootloader unlock · No root · No changes to the physical SIM · No network access · One-tap safe restore*

---

## Why SimRegion?

Many overseas apps, AI services, and region-specific features read the **SIM country code (`simCountryIso`)** reported by the system at startup to determine where the user is. Dual-SIM users in China and users roaming abroad often run into:
