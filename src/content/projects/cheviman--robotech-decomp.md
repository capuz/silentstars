---
repo: "cheviman/robotech-decomp"
name: "robotech-decomp"
description: "Robotech: Battlecry (Xbox, 2002) statically recompiled into C and ported natively to PC with Direct3D 11, without emulation. Bring your own copy: no game data included. Not affiliated with Harmony Gold or TDK Mediactive."
readmeQualityOk: true
url: "https://github.com/cheviman/robotech-decomp"
language: "C"
languages: ["C"]
languagePcts: [95]
topics: ["decompilation", "directx11", "game-port", "recompilation", "xbox", "robotech"]
stars: 11
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-25T22:02:35Z"
lastCommitAt: "2026-11-30T12:34:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 69
undervaluedScore: 35
maintainers: ["cheviman"]
openGraphImageUrl: "https://opengraph.githubassets.com/d01242983548c841c33f7a0974af6cb5f00d8fbc055af2ee805d5f933caafc63/cheviman/robotech-decomp"
fundingLinks: ["GITHUB:https://github.com/cheviman"]
---

# Robotech: Battlecry — native port

A native port of Vicious Cycle's 2002 Xbox game *Robotech: Battlecry* — not an emulator. The original
Xbox executable is statically recompiled into C with [xboxrecomp](https://github.com/sp00nznet/xboxrecomp)
and linked against a runtime that stands in for the Xbox kernel, its GPU, its sound and its controllers.

Where it is going:

- **Windows, Xbox Series, Linux and Mac.** Direct3D 11 first, for Windows and Xbox Series; Vulkan after,
  for Linux and Mac.
- **The game brought up to date**: higher resolutions, widescreen, frame rate, and DLSS.
- **New to it**: multiplayer and mods.

**This repository contains no game data and none of the game's machine code.** The recompiled C the game
runs on is generated on your machine from your own copy of the game, which the build reads and never
changes; nothing generated from it is committed. What the repository holds of the game is the C written by
hand as it is decompiled (`src/game/`) and the names of `symbols/symbols.txt`.
