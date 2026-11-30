---
repo: "LucasPicoli/god-hand-decomp"
name: "god-hand-decomp"
description: "A work-in-progress matching decompilation of God Hand (PS2, NTSC-U, SLUS-21503)."
readmeQualityOk: true
url: "https://github.com/LucasPicoli/god-hand-decomp"
language: "C"
languages: ["C", "C++"]
languagePcts: [61, 31]
stars: 106
forks: 8
openIssues: 0
closedIssues: 15
watchers: 7
contributors: 6
recentReleases: 0
createdAt: "2026-06-03T06:14:48Z"
lastCommitAt: "2026-11-30T13:56:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 32
maintainers: ["LucasPicoli", "nojcc", "lemiur"]
openGraphImageUrl: "https://opengraph.githubassets.com/d51a7622457fc6341488274f1ae7db718ed12651865bafa5f0a711636ca483ad/LucasPicoli/god-hand-decomp"
---

# god-hand-decomp

Matching decompilation of **God Hand** (PS2, 2006, Clover Studio / Capcom). The
goal is to rewrite the game's machine code as C/C++ that, compiled with the
original toolchain, reproduces the NTSC-U retail master (`SLUS-21503`)
**byte-for-byte** from a single source tree.

| key | serial | region | disc | boot ELF | status |
|-----|--------|--------|------|----------|--------|
| `us` | SLUS-21503 | NTSC-U | 1.00 | `SLUS_215.03` | matching (primary) |

The build is **byte-identical to the retail boot ELF** (`elf_sha256` in
[`config/versions.json`](https://github.com/LucasPicoli/god-hand-decomp/blob/HEAD/config/versions.json)) and carries the active C
decompilation. An empty carve already reproduces retail; as functions are
decompiled it stays byte-identical, so 100% matched code means a byte-identical
ELF.

## Goal

Produce C/C++ that compiles back into a byte-identical `SLUS_215.03` plus
matching `.rel` overlays, using the original PS2 toolchain (ee-gcc 2.96 + the
SN linker + dvp-as). The sole aim of this project is to decompile the game;
there is no port.
