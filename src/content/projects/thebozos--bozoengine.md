---
repo: "TheBozos/BozoEngine"
name: "BozoEngine"
description: "The Bozos' native toolchain for PC ports of PlayStation 2 games: a static recompiler and a runtime with native libraries, no emulation"
readmeQualityOk: true
url: "https://github.com/TheBozos/BozoEngine"
language: "C++"
languages: ["C++"]
languagePcts: [91]
topics: ["cpp", "decompilation", "game-engine", "mips", "native-port", "opengl", "pc-port", "playstation-2", "ps2", "recompiler"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-11-02T17:12:29Z"
lastCommitAt: "2026-12-18T09:51:56Z"
lastReleaseAt: "2026-12-01T01:45:21Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["boubou666", "Arzaroth", "RogerBytes"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1ccb4c218bd877622380df99ed1ea13e14e3b41bc08ac948c30a067c159dc87/TheBozos/BozoEngine"
discussionCount: 0
---

# BozoEngine

The Bozos' own toolchain for native PC ports of PlayStation 2 games: a static recompiler for the game's EE code, and a
runtime that answers the game's calls with native PC code. **No PS2 hardware at any level**: no GS, no VU, no VIF/GIF,
no DMA controller, no IOP machine backend, no SPU2. What the game draws goes to a native renderer; what it plays goes to a native
mixer; what it reads, saves and polls comes from native implementations of the libraries it calls.

To see which games run on it and how far along they are, go to [RecompWatcher](https://thebozos.github.io/RecompWatcher/).
The engine's own plan is in [docs/PLAN.md](https://github.com/TheBozos/BozoEngine/blob/HEAD/docs/PLAN.md).

Ports can also statically compile disc libraries into native C++ and bind their SDK imports to reusable host services.
This has no interpreter or device fallback; see [native library and port services](https://github.com/TheBozos/BozoEngine/blob/HEAD/docs/native-irx.md).

## What a port gets

A port built on the engine is a PC game on Windows and Linux. With the real-time layer (`BOZO_APP`), it gets these
without writing them:
