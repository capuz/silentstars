---
repo: "CageTV/AnvilLOD"
name: "AnvilLOD"
description: "Dyndolod Alterative"
readmeQualityOk: true
url: "https://github.com/CageTV/AnvilLOD"
language: "C#"
languages: ["C#"]
languagePcts: [90]
stars: 5
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-06T18:21:52Z"
lastCommitAt: "2026-12-01T09:02:30Z"
lastReleaseAt: "2026-10-11T02:42:01Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 58
undervaluedScore: 56
maintainers: ["CageTV"]
openGraphImageUrl: "https://opengraph.githubassets.com/afaa8b4f754b77fa01d58533760d87383dc43c60b47ea24e86a48c1f44d3658e/CageTV/AnvilLOD"
---

# AnvilLOD

A fast, incremental object-LOD generator for Skyrim SE/AE, built as a modern replacement for DynDOLOD.

Its goals:

- **Fast builds.** Plugins are parsed once, BSAs are indexed once, quads are processed in parallel, and textures go through the GPU.
- **Incremental re-runs.** Every LOD block has a fingerprint, so changing one mod rebuilds only the blocks it touches.
- **Better in-game performance.** Fewer draw calls through merged, atlas-aware blocks.
- **PBR-aware LOD.** Distant terrain and objects should match True PBR / Community Shaders surfaces.

## Downloads

Each release has two downloads:

- **AnvilLOD-&lt;version&gt;.zip**: the tool (desktop app + command line). Unzip anywhere and run `AnvilLOD.App.exe`; it is not a mod and doesn't go in MO2.
- **AnvilLOD SKSE Plugin-&lt;version&gt;.zip**: a FOMOD to install with MO2 or Vortex. It asks for your game version and installs the matching DLL: **SE 1.5.97 up to AE 1.6.1170**, or **newer than 1.6.1170** (1.7.99, 1.7.104 and later).

Maintainers build both with `.\package.ps1` (output in `release\`).
