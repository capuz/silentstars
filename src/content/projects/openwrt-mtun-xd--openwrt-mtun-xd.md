---
repo: "OpenWrt-MTUN-XD/OpenWrt-MTUN-XD"
name: "OpenWrt-MTUN-XD"
description: "MTUN-XD — A Mihomo management suite for OpenWrt and iStoreOS, focused on stability, reliability, and operational control."
originalDescription: "MTUN-XD — A Mihomo management suite for OpenWrt and iStoreOS, focused on stability, reliability, and operational control."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/OpenWrt-MTUN-XD/OpenWrt-MTUN-XD"
language: "JavaScript"
languages: ["JavaScript", "Shell"]
languagePcts: [49, 36]
topics: ["clash", "istoreos", "luci", "mihomo", "mtun-xd", "openwrt"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-18T23:09:21Z"
lastCommitAt: "2026-12-25T03:54:49Z"
lastReleaseAt: "2026-12-22T00:57:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 57
maintainers: ["lima-droid", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad579ed09d6258c7ebfad25cb4c1d57b8f9125b75039cf31643a7315f4127209/OpenWrt-MTUN-XD/OpenWrt-MTUN-XD"
---

Mihomo Management Suite for OpenWrt / iStoreOS

---

## Project Introduction

The suite brings the Mihomo core, the MetaCubeXD UI, the configuration generator, and maintenance features together under a single entry in LuCI at "Services → 墨枢云境".

## Design Philosophy

MTUN-XD does not aim to pile on features. It prioritizes stability, controllability, and predictable behavior.

- **Auditable configuration**: Fixed key ordering and diff support make review and rollback easier.
- **Clear boundaries**: Apart from falling back when WAN address set patching fails, it does not restart the kernel or delete files on its own, leaving control with the user.
- **Restrained defaults**: Ad blocking is disabled by default, and no unnecessary runtime variables are introduced.
- **Reliable deployment**: GEO data is preinstalled locally, reducing dependence on the external network during first startup.
- **Verifiable quality**: 312 self-checks and a Golden baseline ensure that changes are validated.
- **Node autonomy**: It does not provide hosting or automatic fetching of proxy-provider ("airport") subscriptions. The user controls where nodes come from.
