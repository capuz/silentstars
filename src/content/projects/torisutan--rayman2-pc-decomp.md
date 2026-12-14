---
repo: "Torisutan/rayman2-pc-decomp"
name: "rayman2-pc-decomp"
description: "Byte-matching decompilation of Rayman 2 (PC)"
readmeQualityOk: true
url: "https://github.com/Torisutan/rayman2-pc-decomp"
language: "C"
languages: ["C"]
languagePcts: [96]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-23T10:09:11Z"
lastCommitAt: "2026-12-14T10:02:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 42
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/f826bd655f90110a6dd293015a339c6473b4fd2fe7c78d9eb684a80b7d1d7176/Torisutan/rayman2-pc-decomp"
---

# rayman2-pc-decomp

A decompilation of the PC version of **Rayman 2: The Great Escape** (`Rayman2.exe`, GOG release,
MD5 `ef4954015d8b67e3534c9dc40ca3ad6e`). The goal is C source that rebuilds a **byte-identical**
`Rayman2.exe` with the original toolchain (MSVC 5.0 SP3, LINK 5.10, x87).

## Status

**`Rayman2.exe`**: the census of the retail code section (0x00401000..0x0049C000, 2026-12-14) finds **3167 functions**. 65 are library code (C runtime, import thunks) that the linker supplies; the other **3102 are game code, and all of them have C source**. **2711 are byte-exact** (87.4%; 63% of the 597,068 bytes of game code) and 391 are not yet.

The source holds 3272 C functions (`Rayman2.exe/status.json`): where the linker folded identical functions into one retail function, each C function is listed with that address.

**2879 of the 3066 linked game functions are in retail order** (93.9%): the longest run of them, taken in the order of our link, whose retail addresses rise; functions the linker folded into one are left out. A byte-identical exe needs all of them there.
