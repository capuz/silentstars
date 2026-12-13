---
repo: "azmasm/hermit"
name: "hermit"
description: "Hermit (formerly switch2mac): a Mac app that turns your own Nintendo Switch and Switch 2 game dumps into native Apple silicon apps, with the best build for your Mac and a 3D game-case library. Not an emulator."
readmeQualityOk: true
url: "https://github.com/azmasm/hermit"
homepage: "https://github.com/azmasm/hermit/releases/latest"
language: "Swift"
languages: ["Swift"]
languagePcts: [91]
topics: ["apple-silicon", "macos", "metal", "game-launcher", "mac-app", "native-port", "nintendo-switch-2", "nxnative", "swiftui", "game-library"]
stars: 200
forks: 23
openIssues: 2
closedIssues: 180
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-11-03T04:39:04Z"
lastCommitAt: "2026-12-13T18:15:52Z"
lastReleaseAt: "2026-11-08T05:14:18Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 35
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3666cd8a648590b4dfeeaf56f956429a138b5e7227fc65a31b25443d440cf737/azmasm/hermit"
---

# Hermit

**Play your Nintendo Switch and Switch 2 games natively on your Mac.** Hermit is a Mac app that turns **your own game dump** into a normal, double-clickable Mac game: choose your game, press Build, play.

Hermit was called switch2mac until version 0.5.0: older links still lead here, `./switch2mac.py` still works (it runs `hermit.py`), and a few names inside keep the old name.

It is not an emulator, and it contains no game, key or Nintendo artwork: you bring your own copy, and what it builds stays on your Mac. Hermit is an independent, non-commercial fan project, not affiliated with Nintendo ([LEGAL.md](https://github.com/azmasm/hermit/blob/HEAD/LEGAL.md)).

The game's own Arm code runs directly on Apple silicon, its system calls go to a native runtime, and its graphics are translated to Metal ahead of time. Hermit picks the best build of each game for your Mac (chip and memory), based on how each build ran on players' Macs.

## The Hermit app

A Mac app that builds your games for you: choose your game, press **Build**, and it lands in Applications.
