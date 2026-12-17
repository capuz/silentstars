---
repo: "Salru13/JkFlow"
name: "JkFlow"
description: "Run your own PC copy of Blur on a PS4."
readmeQualityOk: true
url: "https://github.com/Salru13/JkFlow"
language: "C"
languages: ["C", "Python"]
languagePcts: [68, 23]
stars: 34
forks: 6
openIssues: 2
closedIssues: 6
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-16T17:33:43Z"
lastCommitAt: "2026-12-17T11:21:38Z"
lastReleaseAt: "2026-12-17T11:24:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 75
undervaluedScore: 19
maintainers: ["Salru13"]
openGraphImageUrl: "https://opengraph.githubassets.com/85774025f3361d88a4db62242560839d1b40f1360984b601d5ec71088286ce54/Salru13/JkFlow"
fundingLinks: ["KO_FI:https://ko-fi.com/jokerx13"]
---

# JkFlow

Play your own PC copy of **Blur** on a PS4 with GoldHEN: offline career, split screen, and online races through AMAX.

-0070d1)

JkFlow is a PS4 app with its own launcher, a Wine runtime for the console and a native DXVK renderer. You bring the game; JkFlow checks your Blur folder, installs what it needs and starts Blur. This repository holds the source of the launcher, the title integration, the Wine PS4 runtime (`wine/`) and the Vulkan driver changes (`mesa/`) of JkFlow 1.01, and the licence texts shipped in the package. Player guide: [README-player.md](https://github.com/Salru13/JkFlow/blob/HEAD/README-player.md).

## What's new in 1.01

- Performance improvements in split screen
- Lower input delay
- New setting: stick dead zone
- Fixed: online crash with profile pictures
- New setting: PS3 button icons
- Various fixes

Already on 1.00? Install 1.01 over it: your Blur folder, saves, settings and account in `/data/JkFlow` stay. If JkFlow then says its files need to be installed, choose **Patch now**.
