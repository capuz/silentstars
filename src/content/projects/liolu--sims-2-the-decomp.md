---
repo: "liolu/sims-2-the-decomp"
name: "sims-2-the-decomp"
description: "Matching decompilation of The Sims 2 (Nintendo DS, ASJP). No game assets included."
readmeQualityOk: true
url: "https://github.com/liolu/sims-2-the-decomp"
language: "C"
languages: ["C"]
languagePcts: [87]
topics: ["decompilation", "ds-decomp-studio", "matching-decompilation", "nintendo-ds", "reverse-engineering"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2026-10-23T19:00:06Z"
lastCommitAt: "2026-12-21T10:59:56Z"
lastReleaseAt: "2026-11-06T18:15:20Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 56
maintainers: ["liolu", "Doxtroy"]
openGraphImageUrl: "https://opengraph.githubassets.com/f32146cab0e06b5ee145111facaec9517936fc253d0d93e8cd90006169d15f59/liolu/sims-2-the-decomp"
---

# The Sims 2 decompilation (EU)

Nintendo DS, game code `ASJP`. Matching decompilation with Metrowerks mwccarm (compiler version still to be identified: `python tools/probe_compiler.py`).

No game assets in this repository: see `extract/README.md`.

## Progress

`██████████░░░░░░░░░░` **50.83%** of the code matched · data 100.00% · 4424/5062 functions

| Part of the code | Files | Functions | Share of all code |
|---|---|---|---|
| Auto-matched (raw m2c output, to clean up) | 4285 | 4285/4285 | 47.68% |
| Reused from other decompilations, not merged into files yet | 138 | 138/138 | 3.14% |
| NitroSDK (Nintendo's system library) | 1 | 1/1 | 0.00% |
| Game code: `src/data/` | 3226 | 0/0 | 0.00% |

*Updated 2026-12-21 by `python tools/match.py progress` ([DS Decomp Studio](https://github.com/liolu/ds-decomp-studio)). A function counts only when it compiles to the exact same bytes and the ROM still rebuilds byte for byte.*

```shell
python tools/configure.py eu
ninja
python tools/match.py status
```
