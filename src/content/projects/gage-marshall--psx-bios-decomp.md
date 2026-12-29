---
repo: "gage-marshall/psx-bios-decomp"
name: "psx-bios-decomp"
description: "Matching decompilation of every PlayStation (PS1) BIOS: 25 images built byte-exact from one source tree with Sony's own compiler"
readmeQualityOk: true
url: "https://github.com/gage-marshall/psx-bios-decomp"
language: "Assembly"
languages: ["Assembly", "C"]
languagePcts: [65, 32]
topics: ["bios", "decomp", "decompilation", "matching-decompilation", "mips", "news-os", "playstation", "ps1", "psx", "r3000"]
stars: 100
forks: 5
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 4
createdAt: "2026-11-28T23:13:19Z"
lastCommitAt: "2026-12-29T11:27:16Z"
lastReleaseAt: "2026-12-28T14:06:06Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 37
maintainers: ["claude", "gage-marshall"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea085f4102be68d361533ec37a2ea2b119637bc0fb8ddd9df74fbbefbebba065/gage-marshall/psx-bios-decomp"
---

# PlayStation BIOS decompilation

A matching decompilation of the PlayStation (PS1) BIOS: one source tree that builds **all 25
known BIOS images** byte for byte, from the DTL-H2000 development board's ROM to the PS one's v4.5,
with the compiler Sony built them with. No ROM is needed to build; each image is checked against
its SHA1.

**Thanks** to [garrettjwilke](https://github.com/garrettjwilke), the first outside contributor,
for sixteen more matching functions, a stack of documented dead ends and tools for checking
matches across all the shells; and to
[shoui520](https://github.com/shoui520), whose matching decompilation of the PSP's PS1 BIOS
([psp2](https://github.com/shoui520/psp2)), built with the same compiler, showed us the source
forms of nine of the last unmatched ROM functions.

*Because it is source, it can be changed: SCPH-5501 rebuilt with the boot screen's PlayStation
wordmark and logo model replaced (two assets and one line of `src/shell/intro.c`), booting a
retail game in DuckStation.*
