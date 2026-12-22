---
repo: "xfynx/prsche-disasm"
name: "prsche-disasm"
description: "Reverse engineering and C/C++ source recovery of Need for Speed: Porsche Unleashed / Porsche 2000 (NFS5, PC 2000), with original-binary indexes, native differential tests and Rust port research."
readmeQualityOk: true
url: "https://github.com/xfynx/prsche-disasm"
language: "Assembly"
languages: ["Assembly", "C"]
languagePcts: [62, 26]
topics: ["cpp", "decompilation", "game-preservation", "ghidra", "need-for-speed", "nfs5", "reverse-engineering", "rust", "source-port", "porsche-2000"]
stars: 7
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-09-22T05:23:34Z"
lastCommitAt: "2026-12-22T10:37:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 41
maintainers: ["xfynx"]
openGraphImageUrl: "https://opengraph.githubassets.com/a9e4bf28171e19529f0fc0b6b4566a085ac821a2978efc83cae011a577171e3c/xfynx/prsche-disasm"
---

# Need for Speed: Porsche Unleashed / Porsche 2000

This project recovers the original PC game's Windows x86 code as C/C++. The target includes the original driving physics, damage, AI, Quick Race, Evolution and Factory Driver careers, used-car market, saves, menus, graphics and audio. The recovered game executable is still pending. [Current status](https://github.com/xfynx/prsche-disasm/blob/HEAD/STATUS.md) | [Roadmap](https://github.com/xfynx/prsche-disasm/blob/HEAD/PLAN.md)

## Build and contribute

Supply your own game files in read-only `local/game/`. From the repository root on Windows x64 with Visual Studio 2022 Build Tools (C++ x86/x64), Windows SDK, CMake and Python 3, build the Win32 recovery modules and verification programs:

```powershell
./scripts/build-v2.ps1
```

Build outputs go under `local/builds/v2/001-original-recovery/`. For toolchain setup, the shared game-link check and reference assets, see [building](https://github.com/xfynx/prsche-disasm/blob/HEAD/docs/building.md) and [installation provenance](https://github.com/xfynx/prsche-disasm/blob/HEAD/docs/game-build.md).
