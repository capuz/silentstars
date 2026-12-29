---
repo: "XL89757/ZWRT-AutoBuild"
name: "ZWRT-AutoBuild"
description: "ZWRT optical modem firmware auto-build (F7005TV3/G7615V2/G7615), built every 12 hours, artifacts published to Releases"
originalDescription: "ZWRT 光猫固件自动编译（F7005TV3/G7615V2/G7615），每12小时构建，产物发布 Releases"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/XL89757/ZWRT-AutoBuild"
language: "Shell"
languages: ["Shell", "Makefile"]
languagePcts: [77, 23]
stars: 14
forks: 11
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-16T06:56:52Z"
lastCommitAt: "2026-12-29T14:34:19Z"
lastReleaseAt: "2026-12-29T11:28:09Z"
status: "thriving"
tags: ["release_machine", "fork_magnet"]
healthScore: 80
undervaluedScore: 29
maintainers: ["XL89757"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3cbde71cc126607aa991dc4d17cfbf4e2e33f334f2a312f65e8cfc933524caa/XL89757/ZWRT-AutoBuild"
---

# ZWRT Optical Modem Firmware Auto-Build

A **configuration-only build repository** based on [fxfall/ZWRT](https://github.com/fxfall/ZWRT). It does not hold a copy of the upstream source. Each build fetches upstream live, compiles a per-device matrix in parallel, and publishes the artifacts to this repository's Releases.

**Builds always track the upstream `next` branch** (the active development line; `master` is no longer maintained and is not used as the build source). **Each device produces 2 firmware sets per build**:
- **Full-plugin edition (full)**: keeps all plugins, with OpenClash as the only proxy. Includes the Mesh controller `zmeshd` + `luci-app-zmesh` (LuCI "Network → Mesh Network"; disabled by default on first boot for protection, enable manually when needed). G7615V2 / G7615 additionally include `luci-app-zte-fttr` (FTTR downstream and optical topology management).
- **Lite edition (lite)**: based on the full edition, with these removed: the IPTV trio (`xupnpd` / `luci-app-xupnpd` / `luci-app-udpxy`), `luci-app-lumen`, `luci-app-zte-fttr` + `zte-fttrd`, and **`zmeshd` / `luci-app-zmesh`** (8 items in total).
