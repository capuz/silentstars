---
repo: "RyGT-Team/RyGT"
name: "RyGT"
description: "Gran Turismo Sport & Gran Turismo 7 on PC"
readmeQualityOk: true
url: "https://github.com/RyGT-Team/RyGT"
homepage: "https://github.com/RyGT-Team/RyGT"
language: "C++"
languages: ["C++"]
languagePcts: [93]
stars: 377
forks: 38
openIssues: 64
closedIssues: 93
watchers: 5
contributors: 250
recentReleases: 6
createdAt: "2026-11-08T01:55:55Z"
lastCommitAt: "2026-12-24T18:31:39Z"
lastReleaseAt: "2026-12-24T19:37:52Z"
status: "newborn"
tags: ["funded", "release_machine"]
healthScore: 89
undervaluedScore: 28
maintainers: ["flyingkangooroo", "xacidr4inx", "SimracingUnc"]
openGraphImageUrl: "https://opengraph.githubassets.com/61859408196430eda4768246e12a5b5ceac0bd233344b5102f81ad2bc0048416/RyGT-Team/RyGT"
fundingLinks: ["KO_FI:https://ko-fi.com/mlgprorektm8"]
discussionCount: 2
---

# RyGT

**Gran Turismo Sport and Gran Turismo 7 running as native Windows programs.**

RyGT ports Gran Turismo Sport (CUSA03220, update 1.69) and Gran Turismo 7 (US CUSA24769 or Europe
CUSA24767, update 1.71 or 1.73) from PlayStation 4 to Windows. The games are not emulated: the converter
turns each game's executable into `Gran Turismo Sport.exe` or `Gran Turismo 7.exe`, the game code runs directly on your CPU, and RyGT's libraries
stand in for the PS4 system. Graphics go through
[shadGT](https://github.com/rygt-team/shadGT/tree/ryty-gpu)'s Vulkan renderer, built as the
games' video output library.

**One runtime, one renderer, one launcher for both games.** The runtime libraries, the renderer and
`RyGTLauncher.exe` are single builds that serve GT Sport and GT7 alike; each tells the games apart
at run time (by the launcher's choice, else by the executable's name). Both games can sit in **one
folder**: everything a game writes is named after its serial (see
[One folder for both games](#one-folder-for-both-games)). ryGT7, the former GT7 port, is merged
into this repository.
