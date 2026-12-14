---
repo: "Qilin1066/ToyCommander--QilinRecomp"
name: "ToyCommander--QilinRecomp"
description: "Native PC, Mac, Linux and iPad/iPhone ports of Toy Commander and Toy Racer (Dreamcast) by static recompilation: widescreen, up to 8x resolution, MSAA, texture packs, four players."
readmeQualityOk: true
url: "https://github.com/Qilin1066/ToyCommander--QilinRecomp"
language: "C++"
languages: ["C++"]
languagePcts: [92]
topics: ["cpp23", "dreamcast", "game-preservation", "recompilation", "static-recompilation", "vulkan", "ios", "ipad"]
stars: 9
forks: 0
openIssues: 1
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-21T02:06:59Z"
lastCommitAt: "2026-12-14T10:00:55Z"
lastReleaseAt: "2026-11-28T08:55:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 56
maintainers: ["Qilin1066"]
openGraphImageUrl: "https://opengraph.githubassets.com/f66ce1e5d0d96def8be73d9fade64720143f46df9ad29fb9dda7abbfdcdb7ffc/Qilin1066/ToyCommander--QilinRecomp"
---

# ToyCommander--QilinRecomp

**Plays on Windows, macOS, Linux and iPad / iPhone (iOS).** The Mac download installs it on your iPad or iPhone.

Static recompilations of **Toy Commander** (No Cliché / Sega, Dreamcast, 1999) and **Toy Racer** (No Cliché / Sega, Dreamcast, 2000) into portable C++23 with a Vulkan 1.3 renderer, for 64-bit Windows, Linux and macOS on x86-64 or ARM64. Any GPU with a Vulkan 1.3 driver is in scope, down to the Raspberry Pi 4 (Mesa 24.3+). Macs run it through MoltenVK.

The two games share an engine and most of this repository's code; each has its own program (`toycommander`, `toyracer`), releases and changelog.

> **No game data is included, and none ever will be.** You need your own copy: Toy Commander's USA disc (`MK-57020`, `V1.022`) or Toy Racer's European disc (`MK-5114950`, `V1.050`, its only release), as a Redump-style dump (a `.cue` beside one `.bin` per track), a `.gdi` with its track files, or a `.chd`. The tools read it from a path you give them.

## Features

Both games have all of these.
