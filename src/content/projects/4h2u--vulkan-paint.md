---
repo: "4h2u/vulkan-paint"
name: "vulkan-paint"
description: "Vulkan paint editor"
readmeQualityOk: true
url: "https://github.com/4h2u/vulkan-paint"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-15T06:05:33Z"
lastCommitAt: "2026-12-29T00:11:18Z"
lastReleaseAt: "2026-12-28T08:13:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 64
maintainers: ["4h2u", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed197e21e9605779bdf817e542f2afca2a948bfba3fa44f8f4c328a769672d74/4h2u/vulkan-paint"
---

Vulkan Paint (`vpaint`) is a Paint.NET-inspired raster editor with an egui interface and a wgpu/Vulkan compositor. It is written from scratch in Rust; no Paint.NET code is included. Paint.NET is a behavioral/architectural reference only.

**Current Linux release:** [v0.3.0](https://github.com/4h2u/vulkan-paint/releases/tag/v0.3.0) — Linux x86_64 tarball and unified AI sidecar. Windows portable builds are published by the release workflow when available.

## Install & run

### Windows

**Prebuilt portable build (Windows 10/11 x86_64):** download `vpaint-<version>-x86_64-windows.zip` from [GitHub Releases](https://github.com/4h2u/vulkan-paint/releases), extract it anywhere and start `vpaint.exe`. No installer, no admin rights and no extra tools are needed.

The zip contains:

- `vpaint.exe` — the editor
- `vpaint-ai-sidecar.exe` — bundled AI runtime for Object Eraser / Remove Background (models are downloaded on demand via **Model Installer…**)
- `plugins\` — example plugins (`.dll`)
- `README.md`, `THIRD-PARTY.md`
