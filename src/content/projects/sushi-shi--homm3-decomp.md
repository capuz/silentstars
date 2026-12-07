---
repo: "sushi-shi/homm3-decomp"
name: "homm3-decomp"
description: "Matching decompilation of Heroes of Might and Magic III"
readmeQualityOk: true
url: "https://github.com/sushi-shi/homm3-decomp"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [54, 38]
topics: ["decompilation", "msvc", "reverse-engineering"]
stars: 35
forks: 6
openIssues: 5
closedIssues: 5
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-07-23T12:17:52Z"
lastCommitAt: "2026-12-07T12:35:31Z"
lastReleaseAt: "2026-07-23T12:18:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 35
maintainers: ["sushi-shi"]
openGraphImageUrl: "https://opengraph.githubassets.com/43368f25baa3ce3b1c27b8062963642b4a0a94975d39a4c225415faa3a9909bc/sushi-shi/homm3-decomp"
---

# homm3-decomp

> **Work in progress.** Most functions of `HEROES3.EXE` match; the remaining
> functions and data are being reconstructed.

C++ reconstruction of **Heroes of Might and Magic III Complete**
(`HEROES3.EXE`, New World Computing, 2000), built with the original Visual C++
6.0 SP3 toolchain under Wine. The Dreamcast and Classic Mac ports are references
for source structure. Retail bytes are authoritative. Supply your own
executables.

## Match status

**Windows `HEROES3.EXE`: 99.86% matched (MAX)**

- Functions exact: 4,733 / 4,785 (98.9%); 10 non-exact proven equivalent
- Linked executable: 10.30% of the file identical to retail at the same offsets (281,360 / 2,732,032 bytes; file size equal, sizes differ: .text, .rdata, .data), linked 2026-12-07; per segment in the details

Weighted by size over 2,000,564 bytes of code. CUR 4,725 exact (99.85%), HIST 4,741 exact (99.88%).
