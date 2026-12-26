---
repo: "TheBozos/Steambot_Chronicles_Recomp"
name: "Steambot_Chronicles_Recomp"
description: "Native PC port of Steambot Chronicles (PS2, SLUS-21344), statically recompiled on BozoEngine: no PS2 emulation, built from your own disc (no game data)"
readmeQualityOk: true
url: "https://github.com/TheBozos/Steambot_Chronicles_Recomp"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [66, 31]
topics: ["bozoengine", "cpp", "decompilation", "emotion-engine", "game-preservation", "irem", "mips", "native-port", "pc-port", "playstation-2"]
stars: 11
forks: 0
openIssues: 1
closedIssues: 3
watchers: 5
contributors: 3
recentReleases: 5
createdAt: "2026-11-29T02:37:19Z"
lastCommitAt: "2026-12-26T23:45:02Z"
lastReleaseAt: "2026-12-22T13:12:34Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 49
maintainers: ["Janacek", "boubou666"]
openGraphImageUrl: "https://opengraph.githubassets.com/9237f19fe559502851eef708206bf895cbbb9aace7871f90fd7fc98dbf690c64/TheBozos/Steambot_Chronicles_Recomp"
---

# Steambot_Chronicles_Recomp

**A native PC port of *Steambot Chronicles* (NTSC-U, `SLUS-21344`), made by statically recompiling the game's PlayStation 2 code to C++. Windows and Linux.**<br>
Built on [BozoEngine](https://github.com/TheBozos/BozoEngine), The Bozos' own toolchain: the game's EE code recompiled to C++, every library and kernel call it makes answered by native code. No PS2 hardware model at any level: no GS, VU, VIF/GIF, DMA, IOP or SPU2.

> **Important**
>
> No game files are included: no ELF, IRX modules, archives, audio streams, or code generated from them.
> You need **your own copy** of the North American release, PS2 ID **`SLUS-21344`**. The port is built against that
> disc's executable:
>
> | File | SHA-1 |
> |---|---|
> | `SLUS_213.44` | `f9cc145772481c9232d5970682d822367969be4b` |
