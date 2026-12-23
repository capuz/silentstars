---
repo: "Project-Holon/aletheia"
name: "aletheia"
description: "From-scratch byte-matching decompilation of Pokemon Black and White"
readmeQualityOk: true
url: "https://github.com/Project-Holon/aletheia"
language: "C"
languages: ["C"]
languagePcts: [95]
stars: 59
forks: 12
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2026-09-13T10:20:56Z"
lastCommitAt: "2026-12-23T10:41:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 32
maintainers: ["OukilIl"]
openGraphImageUrl: "https://opengraph.githubassets.com/6207aa5943c548f3e6596efb695ffe7c1a62e8b12903f71b6f7c692256a835ea/Project-Holon/aletheia"
---

A byte-matching decompilation of Pokémon Black and White. The same source builds the English, French, German, Italian and Spanish cartridges.

All tooling (ROM extraction, rebuilding, disassembly, and build system) is written independently for this repository.

## Status

The project is **100% matched** and links byte-identically to the original ROM using CodeWarrior (`mwldarm`).

| Region | Functions | Instruction Bytes | Match |
|---|---|---|---|
| ARM9 main | 5,418 game + 1,304 SDK | 450,678 game + 144,086 SDK | 100.0% |
| ITCM (autoload) | 11 SDK | 1,826 SDK | 100.0% |
| Overlays (237) | 24,718 game + 3,407 SDK | 2,188,092 game + 564,604 SDK | 100.0% |
| TWL (DSi) | 8 game + 331 SDK | 582 game + 46,600 SDK | 100.0% |
| **Total** | **35,197** | **3,396,468** | **100.0%** |

Decompiled C source code is located in `src/game/` across 1,392 files. File names come from the original source file names that the game's own strings give, where it gives them ([docs/restructure/BOUNDARY.md](https://github.com/Project-Holon/aletheia/blob/HEAD/docs/restructure/BOUNDARY.md)).
