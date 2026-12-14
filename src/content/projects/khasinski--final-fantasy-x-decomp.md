---
repo: "khasinski/final-fantasy-x-decomp"
name: "final-fantasy-x-decomp"
description: "Byte-matching decompilation of Final Fantasy X (PlayStation 2, PAL SCES_504.90)"
readmeQualityOk: true
url: "https://github.com/khasinski/final-fantasy-x-decomp"
language: "C"
languages: ["C"]
languagePcts: [97]
stars: 11
forks: 2
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-11-02T22:19:44Z"
lastCommitAt: "2026-12-14T19:49:06Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 50
maintainers: ["khasinski"]
openGraphImageUrl: "https://opengraph.githubassets.com/1baa013512980d0705b4f1a094074b12b28c28134c4e855aac28d539ed84be98/khasinski/final-fantasy-x-decomp"
fundingLinks: ["GITHUB:https://github.com/khasinski"]
---

# Final Fantasy X decompilation

Recreating Final Fantasy X for PS2 (PAL, `SCES_504.90`) in C,
with compiled code that matches the original game.

## Progress

All catalogued decompilable functions in the main executable and all 584 battle-effect overlays have matching C code.
The [code map](https://github.com/khasinski/final-fantasy-x-decomp/blob/HEAD/docs/codemap.svg) shows where handwritten assembly lives and how much of each binary is built from C.

| Part | Files | C coverage | Matched code | Proven handwritten assembly |
|---|---:|---:|---|---|
| Main ELF | 1 | 100% | 11,416 / 11,416 functions | 196 functions using `INCLUDE_HASM`, 14,580 bytes |
| Battle-effect overlays | 584 | 100% | 451 entirely in C (77.2%), 133 combining C and assembly | 657 function instances, 1,456,624 bytes |
| IOP (`IOPSOUND.IRX`) | 1 (+24 SDK) | 100% | 422 / 422 functions in C. The full 90,240-byte `.text` matches, including 67 SDK import stubs. | 24 Sony SDK modules |
| VU1 (`.vutext`) | 2 | 100% | 1,788 / 1,788 insns (14.0 KB microcode, built from `vu/*.vsm`) | none |
