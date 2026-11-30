---
repo: "Almamu/gtasa-pc-matching"
name: "gtasa-pc-matching"
description: "Compact exe byte-matching decompilation"
readmeQualityOk: true
url: "https://github.com/Almamu/gtasa-pc-matching"
language: "C++"
languages: ["C++"]
languagePcts: [75]
stars: 18
forks: 12
openIssues: 89
closedIssues: 1070
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-11-05T00:32:42Z"
lastCommitAt: "2026-11-30T12:34:25Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 53
maintainers: ["Almamu", "zsrv", "yxz09"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f464b2b7b3662fe9f9b878afea58f9522816860d3e8fee085adde07cd44023c/Almamu/gtasa-pc-matching"
---

# gtasa-pc-matching

A byte-matching decompilation of *Grand Theft Auto: San Andreas* 1.0 for PC, using the compact executable as its base.

This repository doesn't contain the game: you need your own copy to play what it builds. The executable's disassembly
is tracked in `asm/`, split by function, and rebuilds it byte for byte. Functions leave `asm/` one at a time as they're
translated to C++ in `src/`, and a linker script puts them in their place. Only the game's code and RenderWare get
decompiled: libraries are imported where they can be found.

## Getting started

A matching build needs no game files: only this repository, a toolchain of 2002-2003 compilers and SDKs in `deps/`, and
a few modern tools to run them. It links two exes: the compact exe (`build/gta_sa.exe`), the original's byte for byte,
and the normal exe (`build/gta_sa_normal.exe`), the same with no SecuROM pass, held to its own sha256. It ends in
`matches` when both are.

### 1. Clone, and the tools that run the build

```sh
git clone https://github.com/Almamu/gtasa-pc-matching
cd gtasa-pc-matching
```
