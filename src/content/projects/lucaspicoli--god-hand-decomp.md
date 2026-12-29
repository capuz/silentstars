---
repo: "LucasPicoli/god-hand-decomp"
name: "god-hand-decomp"
description: "A work-in-progress matching decompilation of God Hand (PS2, NTSC-U, SLUS-21503)."
readmeQualityOk: true
url: "https://github.com/LucasPicoli/god-hand-decomp"
language: "C"
languages: ["C", "C++"]
languagePcts: [63, 29]
stars: 107
forks: 11
openIssues: 0
closedIssues: 21
watchers: 7
contributors: 7
recentReleases: 0
createdAt: "2026-06-03T06:14:48Z"
lastCommitAt: "2026-12-29T14:33:44Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 34
maintainers: ["LucasPicoli", "nojcc", "Fer5686"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e0d8d2afe18e964f9386474cff70ec2e4f2af2e5656da35b9f2d991d83ce2fa/LucasPicoli/god-hand-decomp"
---

# god-hand-decomp

Matching decompilation of *God Hand* (PS2, 2006, Clover Studio / Capcom). The
goal is C/C++ source that the original toolchain compiles back into the NTSC-U
retail master (`SLUS-21503`), byte for byte, from one source tree.

| key | serial | region | disc | boot ELF | status |
|-----|--------|--------|------|----------|--------|
| `us` | SLUS-21503 | NTSC-U | 1.00 | `SLUS_215.03` | matching (primary) |

The build is byte-identical to the retail boot ELF (`elf_sha256` in
[`config/versions.json`](https://github.com/LucasPicoli/god-hand-decomp/blob/HEAD/config/versions.json)), and every matched function in
it comes from C. The build matched retail before the first function was carved,
and each carve must keep it matching. At 100% matched code, the whole boot ELF
will come from C.

## Goal

Produce C/C++ that compiles back into a byte-identical `SLUS_215.03` plus
matching `.rel` overlays, using the original PS2 toolchain (ee-gcc 2.96 + the
SN linker + dvp-as). The project only decompiles the game. There is no port.

### Scope

"The full game" means the EE side of the disc: every piece below marked in scope.
