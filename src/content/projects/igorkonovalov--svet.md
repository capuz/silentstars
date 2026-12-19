---
repo: "IgorKonovalov/Svet"
name: "Svet"
description: "Game-agnostic voxel engine in Rust: a streaming world of small voxels ray-marched in wgpu compute shaders, edited with deterministic operations that report what they changed, and queried for collision, acoustics and navigation. A library workspace, not a framework."
readmeQualityOk: true
url: "https://github.com/IgorKonovalov/Svet"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["compute-shaders", "deterministic", "game-engine", "graphics", "procedural-generation", "ray-marching", "rust", "voxel", "voxel-engine", "wgpu"]
stars: 13
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-16T06:35:22Z"
lastCommitAt: "2026-12-19T09:20:35Z"
lastReleaseAt: "2026-11-19T07:45:12Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 70
undervaluedScore: 40
maintainers: ["IgorKonovalov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1421753151/411fe081-f47e-4f6b-81eb-173cb47b1645"
---

# Svet

A Rust voxel engine for worlds you dig, ray-marched on the GPU.

Svet streams worlds of small voxels that you can dig, fill and build on. Compute shaders
ray-march the voxels directly; only the distant land, out to about a kilometre, is drawn as
coarse meshes. The name is Slavic: *svet* means "light", and also "the world".

The target baseline is a 2019 mid-range desktop GPU (GTX 1660 / RX 5600 class, 6 GB VRAM) at
60 fps in the `Floor` profile (1080p output with FSR 2 at 2x). Because no baseline card is on
hand, performance is bracketed between two adapters on the dev machine (`docs/nfr.md`, loaded
readings): on an **RTX 3080 Laptop** (above baseline) at `Floor` 1080p with the 1 km far field
settled, GPU pass sums read 7.1 ms in the forest, 5.4 ms in the ruins and 2.9 ms in the cave
(12.4 ms wall p50 in the forest while loading); on the **AMD RADV RENOIR** iGPU (below
baseline), the `Portable` 720p profile (FSR 2 at 2x, 30 fps target) settles at 22.8 to 25.2 ms
wall time (19.4 to 21.7 ms GPU).

It is a library, not a framework. A game picks the crates it needs and keeps its own loop and
entities.
