---
repo: "kooscode/oxos"
name: "oxos"
description: "OXOS: a clean-room, ABI-compatible open-source OG Xbox kernel in C++"
readmeQualityOk: true
url: "https://github.com/kooscode/oxos"
language: "C++"
languages: ["C++"]
languagePcts: [78]
stars: 40
forks: 10
openIssues: 4
closedIssues: 13
watchers: 4
contributors: 3
recentReleases: 10
createdAt: "2021-01-11T08:20:50Z"
lastCommitAt: "2026-12-26T10:31:00Z"
lastReleaseAt: "2026-12-08T09:16:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 85
undervaluedScore: 61
maintainers: ["kooscode", "claude", "catskull"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/328594522/d26bd64d-7c57-492e-b4d3-5da74de96a9a"
---

# OXOS = Open Xbox Operating System

OXOS is an open-source replacement for the original Xbox's kernel and BIOS. It runs retail games and dashboards in [xemu](https://xemu.app) and on real
consoles, from a **fully open BIOS image**: no Microsoft code or boot-ROM dump is needed to build or run it.

## Try it

**Flash to a modchip**
1. Download `oxos_vX.Y.Z.zip` from [releases](https://github.com/kooscode/oxos/releases) and unzip it.
2. Flash `OXOS/bios/bios_vX.Y.Z_256k.bin` (or the 1 MB `bios_vX.Y.Z.bin`): every console, 1.0 to 1.6.
3. Copy the `OXOS` folder to `C:\`: hold **X** at boot to upload it from a browser ([OXOS File Manager](#oxos-file-manager)), or use XODK Dash's FTP
   (`OXOS/apps/xodk_dash.xbe`).

**Run as XBE (Modchip with any BIOS, or softmod)**
1. Download `oxos_vX.Y.Z.zip` from the [latest release](https://github.com/kooscode/oxos/releases/latest) and unzip it.
2. Copy the `OXOS` folder to `C:\` over FTP.
3. Set your dashboards and boot preferences in `C:\OXOS\oxos_settings.ini`.
4. Launch `oxos_vX.Y.Z.xbe` from `C:\OXOS\bios` (or copy and launch it from anywhere)
