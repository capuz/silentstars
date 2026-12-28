---
repo: "ArthurReboulSalze/RetroRecomp"
name: "RetroRecomp"
description: "Static recompiler for 33 retro machines : your own dumps become standalone, native Windows & Linux executables, with a counted interpreter fallback. A gamepad-ready front-end for your collection, and online multiplayer for every game: rollback netplay, up to 4 players, handheld link cable."
readmeQualityOk: true
url: "https://github.com/ArthurReboulSalze/RetroRecomp"
homepage: "https://retro-recomp.com"
language: "Python"
languages: ["Python", "C"]
languagePcts: [61, 22]
topics: ["static-recompilation", "x68000", "arcade", "pc-engine", "amiga", "atari", "scummvm", "playstation", "msx", "amstrad-cpc"]
stars: 137
forks: 13
openIssues: 9
closedIssues: 8
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-09-27T15:46:40Z"
lastCommitAt: "2026-12-28T13:52:04Z"
lastReleaseAt: "2026-10-07T21:38:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 31
maintainers: ["ArthurReboulSalze", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/09c58acd089335ea79f7208071113af22526f2c87b5449b65b4fdbb6c596eeae/ArthurReboulSalze/RetroRecomp"
---

## What it does

You drop your ROMs, arcade romsets or disc images on the window and press Convert. Each game becomes a program that
starts by itself. There is no emulator to set up and no FPGA to buy.

On most machines, RetroRecomp [translates the game's own code to C](https://github.com/ArthurReboulSalze/RetroRecomp/blob/HEAD/docs/ARCHITECTURE.md#offline-conversion) and compiles it on your PC. Code it hasn't seen
runs in an [interpreter](https://github.com/ArthurReboulSalze/RetroRecomp/blob/HEAD/docs/ARCHITECTURE.md#runtime-and-fallback), and the game's report counts it. A few machines keep a complete emulator core inside the
game, with native code for the main CPU only. They have an asterisk in the
[table](#machines) ([how they work](https://github.com/ArthurReboulSalze/RetroRecomp/blob/HEAD/docs/ARCHITECTURE.md#machines-that-run-on-an-emulator-core)).
