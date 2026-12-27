---
repo: "RCT3PlusPlus/RCT3PlusPlus"
name: "RCT3PlusPlus"
description: "An open source reimplementation of RollerCoaster Tycoon 3 tooling and engine in C++26 (GPL-3.0-or-later)"
readmeQualityOk: true
url: "https://github.com/RCT3PlusPlus/RCT3PlusPlus"
language: "C++"
languages: ["C++"]
languagePcts: [91]
topics: ["cpp26", "game-engine", "rct3", "rollercoaster-tycoon", "vulkan"]
stars: 9
forks: 4
openIssues: 43
closedIssues: 207
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-10-12T01:04:02Z"
lastCommitAt: "2026-12-27T16:42:47Z"
lastReleaseAt: "2026-11-16T01:39:39Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 57
maintainers: ["tomast1337"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1414908003/8aa103b0-4d62-4d67-8a62-ec5fed794eec"
discussionCount: 1
---

# rct3++

An open-source reimplementation of RollerCoaster Tycoon 3 Complete Edition, in C++26.

rct3++ is a reimplementation, not a decompilation. It reads the game's data, save and scenario files from
your own copy, and rebuilds the game around them in new code. It will not be a 1:1 match of the original:
where the original's behaviour cannot be read from its files, such as the guest cap or ride physics,
rct3++ uses its own approximations, measured from the game as played or designed from scratch.

rct3++ ships no game content. You need your own legitimate copy of RollerCoaster Tycoon 3 to play.

Status: in development, not yet complete.

## Getting started

How to build rct3++, point it at your game install, configure it and run its test scripts is in
[CONTRIBUTING.md](https://github.com/RCT3PlusPlus/RCT3PlusPlus/blob/HEAD/CONTRIBUTING.md#building-and-running). It builds on Linux, and on 64-bit Windows through
MSYS2: [docs/windows.md](https://github.com/RCT3PlusPlus/RCT3PlusPlus/blob/HEAD/docs/windows.md).
