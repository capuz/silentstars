---
repo: "Rayekkk/FSR4Injector"
name: "FSR4Injector"
description: "AMD's official FSR 4.1 in FSR 3.1+ games, for Decky Loader on SteamOS: built for RDNA 3.5 handhelds like the Legion Go 2, under Proton. One switch per game, a check that it really ran, clean rollback, no OptiScaler."
readmeQualityOk: true
url: "https://github.com/Rayekkk/FSR4Injector"
homepage: "https://github.com/Rayekkk/RayekDeckyStore#installation"
language: "Python"
languages: ["Python"]
languagePcts: [64]
topics: ["amd", "decky-loader", "decky-plugin", "fsr", "fsr4", "handheld", "legion-go-2", "linux-gaming", "proton", "rdna3"]
stars: 29
forks: 3
openIssues: 1
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-10-24T21:02:03Z"
lastCommitAt: "2026-12-08T17:58:41Z"
lastReleaseAt: "2026-12-04T09:57:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 43
maintainers: ["Rayekkk"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1432592047/ea251821-71f7-4e5d-aa67-40ca3ff8c4f8"
---

**AMD's official FSR 4.1 upscaler on your RDNA 3.5 handheld, in SteamOS Gaming Mode.**
Turn it on per game from the Quick Access Menu: AMD's own, unmodified FSR 4 library with the Lite model made for handhelds, in games that already use FSR 3.1. No OptiScaler, nothing patched on disk.

[Features](#features) · [Requirements](#requirements) · [Installation](#installation) · [Quick start](#quick-start) · [Troubleshooting](#troubleshooting) · [How it works](#how-it-works) · [AI disclaimer](#ai-disclaimer)

---

## Features

AMD brought FSR 4.1 to RDNA 3.5 APUs such as the Radeon 890M (Ryzen Z2 Extreme) on Windows in
October 2026. Under Proton the same library loads but quietly falls back to FSR 3, because it
identifies the GPU through Windows driver data that Wine does not have. FSR4 Injector supplies
that one missing answer and manages everything around it.
