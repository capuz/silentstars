---
repo: "YuutaTsubasa/ChaotixRecompiled"
name: "ChaotixRecompiled"
description: "Static recompilation of the Sega 32X game Knuckles' Chaotix into native C++ (Windows/Linux/macOS/Android), with true widescreen. Bring your own ROM; no game data included."
readmeQualityOk: true
url: "https://github.com/YuutaTsubasa/ChaotixRecompiled"
language: "C++"
languages: ["C++"]
languagePcts: [87]
topics: ["cpp17", "decompilation", "sdl3", "sega-32x", "static-recompilation"]
stars: 86
forks: 5
openIssues: 18
closedIssues: 70
watchers: 5
contributors: 4
recentReleases: 10
createdAt: "2026-09-24T02:15:35Z"
lastCommitAt: "2026-12-16T14:42:16Z"
lastReleaseAt: "2026-10-08T16:51:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 36
maintainers: ["YuutaTsubasa", "mechasalesman"]
openGraphImageUrl: "https://opengraph.githubassets.com/27ec090a6db0e86020e6c9e8356e96b5a3f431009679cb8180a43b646e7774ea/YuutaTsubasa/ChaotixRecompiled"
---

# Knuckles' Chaotix Recompiled

A static recompilation of the Sega 32X game *Knuckles' Chaotix* into native
C++. This is not an emulator: the 68000 and both SH-2 CPUs' game code is
translated ahead of time into C++ that is compiled for the host. A small
hardware compatibility layer (32X and Mega Drive registers, both VDPs,
interrupts, timers, sound chips) plus an SDL3 frontend make it an ordinary
native program on each platform.

How it was made, step by step, with the numbers behind each step: the
[Recompiled Handbook](https://yuuta-tsubasa.studio/ChaotixRecompiled/)
(English and Traditional Chinese; its source is [site/index.html](https://github.com/YuutaTsubasa/ChaotixRecompiled/blob/HEAD/site/index.html)).

Much of it comes from the community's code, reports and ideas: see
[Credits](#credits) for everyone who helped.

**No game data is included.** You supply your own legally obtained ROM of
*Knuckles' Chaotix (Japan, USA)* — SHA-1
`0c2fff7bc79ed26507c08ac47464c3af19f7ced7`. No 32X BIOS is needed. Read
[LEGAL.md](https://github.com/YuutaTsubasa/ChaotixRecompiled/blob/HEAD/LEGAL.md) before building or sharing anything.
