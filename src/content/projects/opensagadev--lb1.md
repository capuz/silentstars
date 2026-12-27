---
repo: "opensagadev/lb1"
name: "lb1"
description: "Decompilation of LEGO Batman: The Videogame (2008, Windows)"
readmeQualityOk: true
url: "https://github.com/opensagadev/lb1"
homepage: "https://lb1.dev/"
language: "C++"
languages: ["C++"]
languagePcts: [89]
topics: ["decompilation", "lego-batman", "matching-decompilation", "reverse-engineering"]
stars: 17
forks: 5
openIssues: 5
closedIssues: 118
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2026-10-08T05:03:14Z"
lastCommitAt: "2026-12-27T15:25:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 52
maintainers: ["wasdhjklxyz", "harrisonfishco", "Fabus1184"]
openGraphImageUrl: "https://opengraph.githubassets.com/35be540fd167bef2e438c9699d24e6f3046c16f5a70dfea98aaf699a256e75f5/opensagadev/lb1"
discussionCount: 5
---

# LB1

LB1 is a matching decompilation of **LEGO® Batman™: The Videogame** (Windows,
2008): C and C++ source that the original compiler turns back into the exact
bytes of the original game code.

**[lb1.dev](https://lb1.dev)** ·
[Contributing](https://github.com/opensagadev/lb1/blob/HEAD/CONTRIBUTING.md) ·
[Documentation](https://github.com/opensagadev/lb1/blob/HEAD/docs/) ·
[opensaga](https://opensaga.dev/)

## Status

All of the game's code is matched, for both PC builds. The whole executable is
not.

"Matched" is a claim about the game's functions: each one in `src/` compiles to
the original's instructions, apart from the addresses the linker fills in,
which are checked separately as far as they can be
([docs/pipeline.md](https://github.com/opensagadev/lb1/blob/HEAD/docs/pipeline.md)). It does not cover the whole executable.
Statically linked libraries, static initialisers, data, resources and the link
layout are not reproduced, so `src/` does not yet build a standalone exe
([#468](https://github.com/opensagadev/lb1/issues/468)).

What the rest of the exe takes ([full inventory](https://github.com/opensagadev/lb1/blob/HEAD/docs/exe-inventory.md)):
