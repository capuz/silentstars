---
repo: "ImperialSpy/Nova"
name: "Nova"
description: "Experimental Direct3D 12.X layer for Xbox Series (GDK) titles on Windows (personal research, GPL-3.0)"
readmeQualityOk: true
url: "https://github.com/ImperialSpy/Nova"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["d3d12", "d3d12x", "direct3d12", "emulation", "gdk", "graphics-programming", "rust", "translation-layer", "victory", "windows"]
stars: 16
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-30T06:31:03Z"
lastCommitAt: "2026-11-30T18:00:00Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 9
maintainers: ["ImperialSpy"]
openGraphImageUrl: "https://opengraph.githubassets.com/9bc33e7a3412fa951325d65214830f31e2c4ce89a2fb644451a3ce6d1885ba46/ImperialSpy/Nova"
---

# Nova

Nova is an experimental Direct3D 12.X layer for running Xbox Series (GDK) titles on Windows PCs with Direct3D 12. It
is a personal research project: it is incomplete, it does not render a correct image yet, and it is not meant for
general use.

It is not a fork. The memory model and the D3D12.X layer (devices, queues, command lists, descriptors, pipelines,
textures, presentation) are written from scratch around a different architecture. Several parts are reused from, or
were inspired by, [VIctory](https://github.com/Marvisak/VIctory) and [xcl](https://github.com/xcl-dev/xcl) (see
Credits).

## Why a third approach

Every PC layer for these titles has to bridge the console's unified memory and the PC's split CPU/GPU memory.
VIctory bridges it with copies (shadows) plus change detection; xcl lets the GPU read system RAM. Nova chooses where
each allocation lives when it is reserved, from the class the title itself declares (page protection, coherence,
write-combining):
