---
repo: "gustavocanepa/gt4-decomp"
name: "gt4-decomp"
description: "Matching decompilation of the Gran Turismo 4 (PS2) engine, AI-assisted. No game data included."
readmeQualityOk: true
url: "https://github.com/gustavocanepa/gt4-decomp"
language: "C"
languages: ["C", "C++"]
languagePcts: [62, 36]
topics: ["ai-agents", "decompilation", "gran-turismo", "matching-decompilation", "ps2", "reverse-engineering"]
stars: 156
forks: 22
openIssues: 0
closedIssues: 4
watchers: 11
contributors: 15
recentReleases: 0
createdAt: "2026-10-06T21:35:29Z"
lastCommitAt: "2026-12-27T18:22:31Z"
status: "thriving"
tags: ["funded"]
healthScore: 100
undervaluedScore: 30
maintainers: ["gustavocanepa", "alainlacroix102"]
openGraphImageUrl: "https://opengraph.githubassets.com/21d6e59ae3a920e805d216101fea8495fe61535553ec5728abc62c6106d9b6da/gustavocanepa/gt4-decomp"
fundingLinks: ["GITHUB:https://github.com/gustavocanepa"]
discussionCount: 5
---

# Gran Turismo 4 decompilation

A work-in-progress matching decompilation of the Gran Turismo 4 engine (PS2, `CORE.GT4`, NTSC-U
SCUS-97328 v1.01): C++ source that compiles, with the original compiler, to the exact same
instructions as the game. The long-term goal is a native port.

Most of GT4's game logic lives in Adhoc scripts, which
[OpenAdhoc](https://github.com/Nenkai/OpenAdhoc) already re-creates; this project covers the
executable that runs them. Format documentation comes from the
[Gran Turismo Modding Hub](https://nenkai.github.io/gt-modding-hub/).

Sister project: the [Tourist Trophy decompilation](https://github.com/gustavocanepa/tt-decomp), built on
GT4's code base with the same tools; functions identical in both games are matched once and copied
to the other (`tools/crossgame.py`).

**This repository contains no game data.** You need your own copy of the game.
