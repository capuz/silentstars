---
repo: "GuYeying/pygamest"
name: "pygamest"
description: "Pygame implementation and binding with pure Rust using RustPython as interpreter"
originalDescription: "Pygame implementation and binding with pure Rust using RustPython as interpreter"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GuYeying/pygamest"
homepage: "https://github.com/GuYeying/pygamest"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [64, 35]
topics: ["cross-platform", "gamelib", "high-performance", "pygame"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-30T17:22:03Z"
lastCommitAt: "2026-11-30T14:12:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 51
maintainers: ["GuYeying"]
openGraphImageUrl: "https://opengraph.githubassets.com/2110e9a55814b0c5e86b4ef8d3ed2b7bfc126d71da7552f07bcb58cc11507b93/GuYeying/pygamest"
---

# pygamest

**Next-generation pygame: the native form of Python game development.**

Python binding layer for the [starfish](https://github.com/GuYeying/starfish) engine (wgpu GPU rendering). It embeds the [RustPython](https://github.com/RustPython/RustPython) interpreter, so `import pygame` goes directly to a **Rust native module** (a `#[pymodule]` tree, with no shim and no ctypes). It keeps the pygame mindset, with a GPU-native foundation and one codebase across three platforms.

- **Three platforms**: Windows desktop / Web (wasm32) / Android (arm64 on real devices, tested on HarmonyOS NEXT and the 卓易通 container)
- **One-way dependency red line**: `pygamest → starfish` (the engine itself contains zero Python assets)

## Relationship to pygame (non-infringement disclaimer)

**Independent project, no affiliation statement**: This project (pygamest) has **no affiliation, cooperation, or endorsement** with pygame (pygame.org / pygame-ce) or its community. Likewise, it has no relationship with SDL.
