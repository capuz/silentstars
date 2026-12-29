---
repo: "jonathanperis/fletch"
name: "fletch"
description: "Fletch — Native 2D/3D game and graphics engine written in Blood (zero-FFI core, 7 targets, loop-proved kernels)."
readmeQualityOk: true
url: "https://github.com/jonathanperis/fletch"
homepage: "https://jonathanperis.dev/fletch/"
language: "C++"
languages: ["C++"]
languagePcts: [55]
topics: ["game-development", "graphics", "image-processing", "raylib", "blood", "blood-lang", "game-engine", "native"]
stars: 19
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-24T17:16:58Z"
lastCommitAt: "2026-12-29T15:14:01Z"
lastReleaseAt: "2026-12-26T20:40:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 48
maintainers: ["jonathanperis"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1386020142/8d7261a7-69ba-450a-8c2d-164973ffb660"
fundingLinks: ["GITHUB:https://github.com/jonathanperis", "BUY_ME_A_COFFEE:https://buymeacoffee.com/jonathanperis"]
---

# Fletch

**A native 2D/3D game and graphics engine written in [Blood](https://blood-lang.org).**

Fletch pairs Raylib-style immediate-mode ergonomics with a strictly pure core (`caps: []`, zero FFI). One simulation runs deterministically inside headless CI software rasterization, natively on macOS Metal, Linux Vulkan, Windows D3D11, and in browsers via zero-import Wasm32 (WebGPU with WebGL2 and Canvas2D fallback) — backed by `92` statically proved bounds-check-free kernels.

- **Documentation:** [jonathanperis.dev/fletch/docs/](https://jonathanperis.dev/fletch/docs/)
- **API Reference:** [jonathanperis.dev/fletch/api/](https://jonathanperis.dev/fletch/api/)
- **Live Wasm32 Demos:** [jonathanperis.dev/fletch/demos/](https://jonathanperis.dev/fletch/demos/)

> The earlier Bend 2 implementation is preserved at git tag `archive/bend2`.
