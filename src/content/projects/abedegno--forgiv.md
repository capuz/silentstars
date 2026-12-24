---
repo: "abedegno/forgiv"
name: "forgiv"
description: "Byte-exact decompilations of GivEnergy inverter firmware: C source that rebuilds the shipped images byte for byte, documented and moddable"
readmeQualityOk: true
url: "https://github.com/abedegno/forgiv"
language: "C"
languages: ["C"]
languagePcts: [92]
topics: ["battery-storage", "c2000", "decompilation", "firmware", "givenergy", "inverter", "reverse-engineering", "right-to-repair", "solar", "stm32"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-16T09:38:49Z"
lastCommitAt: "2026-12-24T12:31:20Z"
lastReleaseAt: "2026-10-16T12:28:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 46
maintainers: ["abedegno"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cdcc6e461c031b8f49f3bc19913b6837be9991ebcc8b4dcd4e2178f1a1195f2/abedegno/forgiv"
---

# forgiv

Byte-exact decompilations of GivEnergy firmware: C and assembly source that the original
compiler and linker turn back into the shipped firmware image, byte for byte. I made them to
understand how the equipment works, in particular how the inverter treats its battery.

The repository holds the Hybrid Gen3 LV inverter's ARM and DSP firmware at versions 316
and 319, plus the LV battery BMS at versions 3020, 3022, 4009, 4010 and 4011. Each target has its own source and proof.
Inverter version 318 is pinned and surveyed, without a source reconstruction.
