---
repo: "Redminote11tech/honor-mtk-unlocker"
name: "honor-mtk-unlocker"
description: "Open-source bootloader unlock tool for Honor MediaTek devices (Honor 90 Lite CRT-NX1, Honor X6b JDY-LX2, Magic8 Pro Air LDY-AN00) - Windows & Linux"
readmeQualityOk: true
url: "https://github.com/Redminote11tech/honor-mtk-unlocker"
homepage: "https://redminote11tech.github.io/honor-mtk-unlocker/"
language: "Rust"
languages: ["Rust", "Dart"]
languagePcts: [59, 20]
topics: ["android", "bootloader-unlock", "lk", "mediatek", "mt6833", "right-to-repair", "seccfg", "honor-90-lite", "flutter", "honor"]
stars: 10
forks: 4
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-07T11:04:27Z"
lastCommitAt: "2026-12-29T17:54:12Z"
lastReleaseAt: "2026-12-29T17:58:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 44
maintainers: ["Redminote11tech"]
openGraphImageUrl: "https://opengraph.githubassets.com/023bcd1ec2956627d1b92e032802e8e85fbe50430c11bed5bb5d0cc0865046c1/Redminote11tech/honor-mtk-unlocker"
---

# Honor MTK Unlocker

Open your **Honor MediaTek** device's bootloader. Fully supported on:
- **Honor 90 Lite** (`CRT-NX1` / `CRT-N31` / `HNCRT-M2`, MT6833) — MagicOS 7.1 & MagicOS 9
- **Honor X6b** (`JDY-LX2` / `JDY-L52` / `HNJDY-M1`, MT6768) — MagicOS 10
- **Honor X5c Plus** (`NLA-LX2P` / `HNNLA-M`, MT6768/MT6769) — MagicOS 9 *(signature & preloader verified, pending live device test)*
- **Honor 600 Lite** (`LNA-NX1` / `HNLNA-M1`, MT6858) — MagicOS 10 / 11 *(AArch64 LK + cert2 verified, pending live device test)*
- **Honor Magic8 Pro Air** (`LDY-AN00` / `HNLDY-M`, MT6993) — MagicOS 10

Every other Honor MediaTek device can produce a read-only support pack so new
firmware can be added.

Snapdragon and other non-MediaTek devices are rejected. This tool targets
MediaTek bootloaders only.

## How the unlock works

The unlock is **LK-only**. The tool patches the LK (little kernel bootloader)
partition on both slots. The patch changes the cached fb unlockstate so the
fastboot gate reports the FB LockState as UNLOCKED.
