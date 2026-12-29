---
repo: "khasinski/final-fantasy-x-decomp"
name: "final-fantasy-x-decomp"
description: "Byte-matching decompilation of Final Fantasy X (PlayStation 2, PAL SCES_504.90)"
readmeQualityOk: true
url: "https://github.com/khasinski/final-fantasy-x-decomp"
language: "C"
languages: ["C"]
languagePcts: [91]
stars: 12
forks: 2
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-11-02T22:19:44Z"
lastCommitAt: "2026-12-29T13:22:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 50
maintainers: ["khasinski"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc93f7e81e6a9fb83b6267027b01e203619c927c67233b0f4f9c67aa0a09c84c/khasinski/final-fantasy-x-decomp"
fundingLinks: ["GITHUB:https://github.com/khasinski"]
---

# Final Fantasy X decompilation

A C reconstruction of Final Fantasy X for PlayStation 2 (PAL, `SCES_504.90`).

The rebuilt main ELF matches the original byte for byte on all 10 identified discs.

The matching build requires a retail ELF extracted from your disc.
The [regional builds](https://github.com/khasinski/final-fantasy-x-decomp/blob/HEAD/docs/REGIONAL_DATA.md) compile shared data from C
and still read assets, pointer values and other data from the PAL ELF.
Three [experimental PAL layouts](https://github.com/khasinski/final-fantasy-x-decomp/blob/HEAD/docs/SHIFTABILITY.md) reach the first
scene in PCSX2. All 584
[PAL effects](https://github.com/khasinski/final-fantasy-x-decomp/blob/HEAD/docs/EFFECT_RELINK.md) relink for those layouts. Two ran with
the 8,192-byte shift. A [local +320 PAL disc](https://github.com/khasinski/final-fantasy-x-decomp/blob/HEAD/docs/PAL_DISC.md) with all
584 effects completed a menu-driven battle from a synthetic save.
Full-game shiftability remains unverified.
