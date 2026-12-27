---
repo: "0xweird0/sm-t585-linux"
name: "sm-t585-linux"
description: "Linux 7.3.10 for the Samsung Galaxy Tab A6 10.1 (SM-T585). Boots Debian and other distros alongside Android, with a touch boot menu and an on-device installer."
readmeQualityOk: true
url: "https://github.com/0xweird0/sm-t585-linux"
homepage: "https://github.com/0xweird0/sm-t585-linux/releases/latest"
language: "C"
languages: ["C"]
languagePcts: [46]
topics: ["android", "arm64", "debian", "device-drivers", "dual-boot", "exynos", "exynos7870", "galaxy-tab-a", "gtaxllte", "linux"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-12-23T12:43:12Z"
lastCommitAt: "2026-12-27T10:37:58Z"
lastReleaseAt: "2026-12-27T10:40:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 29
maintainers: ["0xweird0"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a711d41f23a70ab96fccece2fc96177b5e8cb9245e4cc961340804c83be7dbb/0xweird0/sm-t585-linux"
---

# Linux for the Galaxy Tab A 10.1

**Boots Linux alongside Android on the Samsung SM-T585.**

Install Debian and other distros from a touch boot menu. Linux kernel 7.3.10,
everything in `/data/linux`, and Android stays.

**[⬇ Download](https://github.com/0xweird0/sm-t585-linux/blob/HEAD/../../releases/latest)** · **[How to install](https://github.com/0xweird0/sm-t585-linux/blob/HEAD/docs/INSTALL.md)**

[Kernel](#1-the-kernel) · [Boot menu](#2-the-boot-menu) · [Charging animations](#3-charging-animations) · [Install](#install) · [Distros](#distros) · [Guides](#guides)

## How it fits together

| Part | What it is | Where it is on the tablet |
|---|---|---|
| **1. Kernel** | Linux 7.3.10 with drivers for this tablet | Boot image. Most modules: `/data/linux/modules` |
| **2. Boot menu** | Starts first, and starts everything else | The same boot image |
| **3. Charging animations** | What you see while it charges | `/data/linux/charging` |

Android's own system is not changed. Only its boot image is replaced, and you can put it
back.
