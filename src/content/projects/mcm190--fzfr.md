---
repo: "Mcm190/FZFr"
name: "FZFr"
description: "Static recompilation of FAST Fusion for Windows and Linux. Requires your own legally dumped copy. Contains no game code or assets."
readmeQualityOk: true
url: "https://github.com/Mcm190/FZFr"
language: "C"
languages: ["C"]
languagePcts: [84]
topics: ["fast-fusion", "linux", "pc-port", "recompiler", "static-recompilation", "switch-2", "vulkan", "windows"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-13T18:46:20Z"
lastCommitAt: "2026-12-14T10:00:16Z"
lastReleaseAt: "2026-12-14T10:01:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 30
maintainers: ["Mcm190"]
openGraphImageUrl: "https://opengraph.githubassets.com/60209b12f1df622d241ad6848fedc811b907fc11b62e587bbd76c3547810a252/Mcm190/FZFr"
---

**FZFr** is a **full static recompilation** that turns your own copy of **FAST Fusion** into a true native x86-64 PC
program — **no emulator, no JIT, and no external emulator host**.

- **ARM64 → C → Native x86-64**: Every function in the game's executables (`exefs/`) is statically lifted ahead of time
  into C and compiled with Clang/Zig into a standard native PC binary.
- **SM86 Shaders → GLSL → SPIR-V**: The game's Switch 2 GPU shaders are statically decoded and compiled ahead of time to
  SPIR-V for native **Vulkan 1.3** rendering.
- **Native PC Runtime**: A lightweight C/C++ runtime implements the console OS, audio, input, and NVN2-to-Vulkan
  layer directly on Windows and Linux.

> **Important**
>
> **You need your own, legally dumped copy of FAST Fusion.** Nothing from the game is in this repository or in the
> downloads: no code, no art, no music, no keys. FZFr does not download games or decrypt them, and will not work without
> a copy you made yourself.
