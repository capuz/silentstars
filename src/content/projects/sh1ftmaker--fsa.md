---
repo: "sh1ftmaker/fsa"
name: "fsa"
description: "Work-in-progress decompilation of The Legend of Zelda: Four Swords Adventures (GameCube)"
readmeQualityOk: true
url: "https://github.com/sh1ftmaker/fsa"
language: "C++"
languages: ["C++"]
languagePcts: [76]
stars: 23
forks: 9
openIssues: 31
closedIssues: 19
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2026-04-14T22:03:37Z"
lastCommitAt: "2026-12-29T17:50:03Z"
status: "thriving"
tags: []
healthScore: 86
undervaluedScore: 46
maintainers: ["sh1ftmaker", "brendongl", "unlikelyzero"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca4bda3c9ab06fb5f455c73c6046df9c42da2f8dea9f1e91803ce5de830b3f89/sh1ftmaker/fsa"
---

A byte-matching decompilation of <i>The Legend of Zelda: Four Swords Adventures</i> for the GameCube.

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

game code in its eight categories, the bottom row the libraries. Click a block to open it in the

---

## Progress

As of 2026-12-29:

- **Structural progress: 93.27 %** (4,143,144 of 4,442,032 bytes): matched code plus, for each structurally matched or close function, its size times its match percent.
- **All functions: 99.33 %** (4,412,378 of 4,442,032 bytes): the same over every written function, structurally matched or not.
- **Matched code: 65.83 %** (2,924,136 of 4,442,032 bytes), **10,597 / 11,557** functions fully matched.
- **Structurally matched:** 11,255 / 11,557 functions (same instructions, register or order differences only), +178 close.
- **531 of 904** split units are Matching, and `main.dol` built from them links byte-identically (SHA-1 OK).

### Libraries

The Dolphin SDK, GX, JSystem, and MSL, Runtime and MetroTRK: imported from
other decompilations and finished file by file. What is left is a few dozen
holdouts.
