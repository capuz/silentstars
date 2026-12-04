---
repo: "Torisutan/rayman2-pc-decomp"
name: "rayman2-pc-decomp"
description: "Rayman 2 PC decompilation"
readmeQualityOk: true
url: "https://github.com/Torisutan/rayman2-pc-decomp"
language: "C"
languages: ["C"]
languagePcts: [96]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-23T10:09:11Z"
lastCommitAt: "2026-12-04T19:52:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 42
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3c994432b956333919ccc9cabb6926c7d3d9dd756be91820f0761ca72794f97/Torisutan/rayman2-pc-decomp"
---

# rayman2-pc-decomp

A decompilation of the PC version of **Rayman 2: The Great Escape** (`Rayman2.exe`, GOG release,
MD5 `ef4954015d8b67e3534c9dc40ca3ad6e`). The goal is C source that rebuilds a **byte-identical**
`Rayman2.exe` with the original toolchain (MSVC 5.0 SP3, LINK 5.10, x87).

## Status

**`Rayman2.exe`**: the census of the retail code section (0x00401000..0x0049C000, 2026-12-04) finds **3166 functions**. 65 are library code (C runtime, import thunks) that the linker supplies; the other **3101 are game code, and all of them have C source**. **2705 are byte-exact** (87.2%; 63% of the 596,899 bytes of game code) and 396 are not yet.

The source holds 3269 C functions (`Rayman2.exe/status.json`): where the linker folded identical functions into one retail function, each C function is listed with that address.
