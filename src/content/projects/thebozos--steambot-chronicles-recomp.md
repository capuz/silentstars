---
repo: "TheBozos/Steambot_Chronicles_Recomp"
name: "Steambot_Chronicles_Recomp"
description: "Native PC port of Steambot Chronicles (PS2, SLUS-21344), statically recompiled on BozoEngine: no PS2 emulation, built from your own disc (no game data)"
readmeQualityOk: true
url: "https://github.com/TheBozos/Steambot_Chronicles_Recomp"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["bozoengine", "cpp", "decompilation", "emotion-engine", "game-preservation", "irem", "mips", "native-port", "pc-port", "playstation-2"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-11-29T02:37:19Z"
lastCommitAt: "2026-12-08T13:41:46Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["boubou666", "Janacek"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ac1fe3cbc92f62ddd726e915d74b6880f8336de8aa585c01252d3f5da10becf/TheBozos/Steambot_Chronicles_Recomp"
---

# Steambot_Chronicles_Recomp

**A native PC port of *Steambot Chronicles* (NTSC-U, `SLUS-21344`), made by statically recompiling the game's PlayStation 2 code to C++. Windows first; Linux later.**<br>
Built on [BozoEngine](https://github.com/TheBozos/BozoEngine), The Bozos' own toolchain: the game's EE code recompiled to C++, every library and kernel call it makes answered by native code. No PS2 hardware model at any level: no GS, VU, VIF/GIF, DMA, IOP or SPU2.

-1b8cff)

> **Important**
>
> No game files are included: no ELF, IRX modules, archives, audio streams, or code generated from them.
> You need **your own copy** of the North American release, PS2 ID **`SLUS-21344`**. The port is built against that
> disc's executable:
>
> | File | SHA-1 |
> |---|---|
> | `SLUS_213.44` | `f9cc145772481c9232d5970682d822367969be4b` |
