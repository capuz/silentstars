---
repo: "tmcleroy/cps2recomp"
name: "cps2recomp"
description: "CPS-2 Recomp: unofficial native PC ports of Capcom CPS-2 arcade games (Street Fighter Alpha 2, Super Puzzle Fighter II Turbo, Vampire Savior) via static recompilation, with training modes, in one launcher: macOS, Linux, Steam Deck, Windows. Requires your own ROM sets. Beta."
readmeQualityOk: true
url: "https://github.com/tmcleroy/cps2recomp"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["arcade", "cpp20", "cps2", "decompilation", "fighting-games", "game-port", "m68k", "recompilation", "sdl3", "static-recompilation"]
stars: 362
forks: 38
openIssues: 69
closedIssues: 136
watchers: 9
contributors: 15
recentReleases: 10
createdAt: "2026-10-13T14:38:26Z"
lastCommitAt: "2026-12-18T05:39:43Z"
lastReleaseAt: "2026-10-29T00:35:12Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 93
undervaluedScore: 27
maintainers: ["tmcleroy", "gallaux", "chanhpomme"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f69466b8808d971ba81180fc791024c66bcafc83045b23ab5ff35a010b92f83/tmcleroy/cps2recomp"
---

# CPS-2 Recomp

**[Join me on Discord](https://discord.gg/cyVJBEgvbE)**

**Unofficial native PC ports of Capcom's CPS-2 arcade games (and a CPS-1 one), for macOS, Linux (Steam Deck and
ARM64 included), Windows and Android, in one download with one launcher.** Each game's program is translated ahead of time
into C++ and runs on a machine written for this project, not an emulator. The fighting games add a full training
mode, online play with rollback, widescreen and new modes.

**[Get started →](#getting-started)**

**No game files are included.** You need your own copy of each game: its arcade ROM set (a CPS-2 game's with its key
file). Only the versions named below work for each game, and this project cannot help you get one.
[`dat/cps2recomp.dat`](https://github.com/tmcleroy/cps2recomp/blob/HEAD/dat/cps2recomp.dat) lists every set and the files each game reads, with their sizes and checksums,
for a ROM manager (clrmamepro, ROMVault) to check your sets or rebuild them.
