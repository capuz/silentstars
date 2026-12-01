---
repo: "Kataglyphis/BeschleunigerBallett"
name: "BeschleunigerBallett"
description: "🚀 C++23 based acceleration playground. Contains renderer with Vulkan support. Serves as playground for me to test new CMake/C++/Vulkan... features🚀"
readmeQualityOk: true
url: "https://github.com/Kataglyphis/BeschleunigerBallett"
homepage: "https://beschleunigerballette.jonasheinle.de/"
language: "C++"
languages: ["C++"]
languagePcts: [89]
topics: ["rendering", "vulkan", "path-tracing", "physically-based-rendering", "cmake", "cpp", "rust"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 4
recentReleases: 6
createdAt: "2021-09-18T12:48:54Z"
lastCommitAt: "2026-12-01T09:04:39Z"
lastReleaseAt: "2026-11-27T02:57:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 88
maintainers: ["Kataglyphis"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c25ac43758df966633017604e60231692d23d2e582dc14dadec29f745e72ae0/Kataglyphis/BeschleunigerBallett"
fundingLinks: ["GITHUB:https://github.com/Kataglyphis"]
---

[**Docs site**](https://beschleunigerballette.jonasheinle.de/)

BeschleunigerBallett is a renderer and graphics-engine playground used to explore modern graphics APIs and the surrounding engineering workflow. The repository combines a C++23-modules Vulkan engine, a companion Rust WebGPU renderer (native + browser), build automation, packaging, testing, documentation, and Rust integration.

## Highlights

- **Vulkan renderer in C++23 modules:** forward and deferred rasterization, ray tracing, path tracing, PBR, cascaded shadow maps, skybox, volumetric clouds, FXAA.
- **A docked Dear ImGui editor:** scene outliner and model library, an inspector per object, a profiler with per-pass GPU timings, a DPI-aware graphite theme; F1 hides it.
- **Fail-fast engine plumbing:** VMA memory, fence-synced uploads, a persisted `VkPipelineCache`, exceptions disabled project-wide.
- **A Rust WebGPU sibling renderer** from [OxidANT](https://github.com/Kataglyphis/OxidANT), native and [in the browser](https://beschleunigerballette.jonasheinle.de/webgpu_demo.html), sharing the shader math owned in OxidANT's pinned `shaders/` tree.
