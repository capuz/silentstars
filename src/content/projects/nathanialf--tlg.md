---
repo: "nathanialf/tlg"
name: "tlg"
description: "Decompilation of The Last Guardian (PS4)"
readmeQualityOk: true
url: "https://github.com/nathanialf/tlg"
homepage: "https://nathanialf.github.io/tlg/"
language: "C++"
languages: ["C++"]
languagePcts: [94]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-10-24T19:46:54Z"
lastCommitAt: "2026-12-28T14:21:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["nathanialf"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9e56e7fee0300d0be93a0b361d4e7ec15db18022902cd548876b67bf3fa7c81/nathanialf/tlg"
---

# tlg

A source tree for the PlayStation 4 game **The Last Guardian** (Sony
Interactive Entertainment / genDESIGN / Japan Studio, 2016) that rebuilds the
executable of the EU retail base game 1.00, CUSA03745
(`EP9000-CUSA03745_00-LASTGUARDIANEU00`, `eboot.bin`), function by function.
`VERSION=base` picks the target (the only one, and the default).

The original was built with Sony's Orbis clang (SDK 03.508) and linked by its
linker against the SDK, neither of which is public. This tree is compiled with
a public clang, so the unit of proof is the function, not the file: a
function counts as matched when its compiled instructions equal the base
executable's at its address, with only the fields the linker fills masked
(`tools/match_check.py`). [`docs/MATCH.md`](https://github.com/nathanialf/tlg/blob/HEAD/docs/MATCH.md) describes the
workflow and [`docs/TARGETS.md`](https://github.com/nathanialf/tlg/blob/HEAD/docs/TARGETS.md) the target and what the
executable says about its own build.

| Target | Matched |
| --- | --- |
| [EU retail base game 1.00 (CUSA03745)](https://nathanialf.github.io/tlg/#base) |      |
