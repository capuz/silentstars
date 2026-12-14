---
repo: "pengx17/live2d-forge"
name: "live2d-forge"
description: "Single-image to Live2D pipeline, pure-WebGPU interactive stage, and 27-gate automated QA."
readmeQualityOk: true
url: "https://github.com/pengx17/live2d-forge"
homepage: "https://live2d-forge.pages.dev"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [75, 21]
topics: ["anime", "live2d", "psd", "vtuber", "webgpu"]
stars: 410
forks: 41
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-12-02T07:13:24Z"
lastCommitAt: "2026-12-14T10:04:10Z"
lastReleaseAt: "2026-12-10T03:32:35Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 29
maintainers: ["pengx17"]
openGraphImageUrl: "https://opengraph.githubassets.com/61d461c6fc44551c4dc37d702deaa407fa2e0ce90da8256a0cd1d475331db958/pengx17/live2d-forge"
---

# Live2D Forge

Live2D Forge turns a single illustration into a layered 2K PSD and a packed `.k2d` avatar. The browser player renders it with WebGPU, including head projection, hair and cloth motion, lip-sync and optional webcam tracking.

The native [Pion](https://github.com/AFK-surf/pion) CLI prepares images, assembles and verifies PSDs, packs models, compares captures and runs the showcase release gate. PNG and JPEG use pinned Pion packages. Forge reads and writes layered PSDs and generates its mouth meshes directly. The browser entry uses native ES modules and needs no bundler.

- **Interactive Workflow Explainer (Celeste Flagship)**: https://live2d-forge.pages.dev
- **Live WebGPU Stage (Celeste Flagship)**: https://live2d-forge.pages.dev/stage/
