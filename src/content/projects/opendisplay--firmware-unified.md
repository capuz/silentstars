---
repo: "OpenDisplay/Firmware_Unified"
name: "Firmware_Unified"
description: "Unified OpenDisplay firmware: one repo for all targets (ESP32-S3/C3/C6, nRF52840, nRF54L15, EFR32BG22), sharing protocol, config and transfer logic"
readmeQualityOk: true
url: "https://github.com/OpenDisplay/Firmware_Unified"
language: "C"
languages: ["C", "C++"]
languagePcts: [63, 24]
stars: 17
forks: 14
openIssues: 11
closedIssues: 9
watchers: 2
contributors: 8
recentReleases: 6
createdAt: "2026-07-25T05:51:32Z"
lastCommitAt: "2026-12-20T09:37:16Z"
lastReleaseAt: "2026-11-25T20:02:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 88
undervaluedScore: 55
maintainers: ["davelee98", "jonasniesner"]
openGraphImageUrl: "https://opengraph.githubassets.com/68993283bdfd9c358e4c43e1090b9f247ea1f7422901ae79d1ca096bd55f1776/OpenDisplay/Firmware_Unified"
---

# Firmware_Unified

One repository for **all OpenDisplay firmware targets**, replacing four independently
versioned repos that had drifted apart while implementing the same wire protocol.

> **Status: all three targets build; two are hardware-verified** (updated 2026-08-17).
> `targets/esp32-idf/` builds **13 boards** (11 shipping + 2 debug) and is verified on an
> ESP32-S3. `targets/nordic-zephyr/` builds three boards and is verified on `xiao_nrf52840`
> only — its other two boards build clean but have never been flashed.
> `targets/efr32bg22-slc/` builds headless and **has never been flashed**.
> [docs/HARDWARE_MATRIX.md](https://github.com/OpenDisplay/Firmware_Unified/blob/HEAD/docs/HARDWARE_MATRIX.md) is the board list, with the release/debug
> variants and the kernel each runs on;
> [docs/HARDWARE_VERIFICATION_CHECKLIST.md](https://github.com/OpenDisplay/Firmware_Unified/blob/HEAD/docs/HARDWARE_VERIFICATION_CHECKLIST.md) is what has
> actually run on silicon. A board building is not a board working.
>
> Two things that sound like omissions but are deliberate:
>
> - **The Arduino shim is gone** (2026-08-16). `targets/esp32-idf/compat/` went 22 files to 0 and
>   was deleted.
