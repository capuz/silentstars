---
repo: "Almamu/gtasa-pc-matching"
name: "gtasa-pc-matching"
description: "Compact exe byte-matching decompilation"
readmeQualityOk: true
url: "https://github.com/Almamu/gtasa-pc-matching"
language: "C++"
languages: ["C++"]
languagePcts: [73]
stars: 44
forks: 16
openIssues: 77
closedIssues: 1185
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-11-05T00:32:42Z"
lastCommitAt: "2026-12-03T02:53:35Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 41
maintainers: ["Almamu", "zsrv"]
openGraphImageUrl: "https://opengraph.githubassets.com/84576be9705378f4a712c8d2ee57b786a8f14e2e67de3ddbef0356d9964c6ff4/Almamu/gtasa-pc-matching"
---

# gtasa-pc-matching

A byte-matching decompilation of *Grand Theft Auto: San Andreas* 1.0 for PC, using the compact executable as its base.

This repository doesn't contain the game: you need your own copy to play what it builds. The executable's disassembly
is tracked in `asm/`, split by function, and rebuilds it byte for byte. Functions leave `asm/` one at a time as they're
translated to C++ in `src/`, and a linker script puts them in their place. Only the game's code and RenderWare get
decompiled: libraries are imported where they can be found.

## Getting started

A matching build needs no game files: only this repository, a toolchain of 2002-2003 compilers and SDKs in `deps/`, and
a few modern tools to run them. VS.NET 2002's LINK 7.0 links it, as the original was, and it makes two exes: the
compact exe (`build/gta_sa.exe`), the original's byte for byte, and the normal exe (`build/gta_sa_normal.exe`), LINK's
own link with no SecuROM pass and no other pass after it, which isn't checked. It ends in `matches` when the compact exe
is the original's.
