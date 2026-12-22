---
repo: "maluramichael/re-stta"
name: "re-stta"
description: "Full reverse engineering of Starship Troopers: Terran Ascendancy (2000), rebuilding the game function by function into a native executable"
readmeQualityOk: true
url: "https://github.com/maluramichael/re-stta"
language: "C++"
languages: ["C++"]
languagePcts: [98]
topics: ["cpp", "decompilation", "game-preservation", "ghidra", "retro-gaming", "reverse-engineering", "rts", "starship-troopers", "windows", "retro-games"]
stars: 11
forks: 1
openIssues: 3
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 6
createdAt: "2026-11-29T17:59:43Z"
lastCommitAt: "2026-12-22T20:10:49Z"
lastReleaseAt: "2026-12-22T10:37:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 48
maintainers: ["maluramichael"]
openGraphImageUrl: "https://opengraph.githubassets.com/5352a15622cd6bfb204671fb6158f4350ef01d805bba3a67e49dcc31a301f37e/maluramichael/re-stta"
---

# re-stta

A full reverse engineering of **Starship Troopers: Terran Ascendancy** (Blue Tongue Software / Hasbro Interactive, 2000, English PC version). The goal is a working executable built from our own code that runs the game with the assets of an existing installation, plus a fully named Ghidra project.

The work comes in two stages. The rebuild (`stta.exe` and `stta-re.dll`) loads the original executable and replaces its functions with rebuilt code; it is playable today and ships as a setup. The engine rewrite (`restta`) is a clean engine written from scratch that needs no original code at all; it is still being built.

This repository contains no game files. You need your own copy of the game (the Nvidia patch from 29 Oct 2001 is the main target).
