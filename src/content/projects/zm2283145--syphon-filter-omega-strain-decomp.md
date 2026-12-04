---
repo: "zm2283145/syphon-filter-omega-strain-decomp"
name: "syphon-filter-omega-strain-decomp"
description: "Matching decompilation of Syphon Filter: The Omega Strain (PS2, NTSC-U SCUS_972.64). No game data included."
readmeQualityOk: true
url: "https://github.com/zm2283145/syphon-filter-omega-strain-decomp"
language: "C"
languages: ["C"]
languagePcts: [95]
stars: 9
forks: 0
openIssues: 2
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-10-09T17:52:03Z"
lastCommitAt: "2026-12-04T04:37:50Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 68
undervaluedScore: 34
maintainers: ["zm2283145"]
openGraphImageUrl: "https://opengraph.githubassets.com/603284a240a2f8ade87ffcf5ec23f8616501d045a2ef569520269f73d1debe34/zm2283145/syphon-filter-omega-strain-decomp"
---

# Syphon Filter: The Omega Strain — matching decompilation

This repository holds a **matching decompilation** of the PS2 executable
`SCUS_972.64` (NTSC-U). The goal is C source that, built with the original
compiler, reproduces the retail executable byte for byte.

No game data is stored in Git. You need your own copy of the game; every file
derived from it (split assembly, objects, the rebuilt executable) is created
locally in git-ignored folders.

## Status

See [PROGRESS.md](https://github.com/zm2283145/syphon-filter-omega-strain-decomp/blob/HEAD/PROGRESS.md) for the current match percentage, evidence and
open decisions, and [DECOMP_DEV.md](https://github.com/zm2283145/syphon-filter-omega-strain-decomp/blob/HEAD/DECOMP_DEV.md) for listing on decomp.dev.
The progress report shows **14,348 / 14,348 functions and 3,660,472 /
3,660,472 code bytes (100 %) of the tracked set**. Three functions (592 bytes:
`CalcCostFunc`, `NellyLog2`, `NellyInvLog2`) are compiler output kept as
assembly by the owner's decision and are excluded from that set; they are still
assembled and linked, and the rebuilt executable matches retail.
