---
repo: "IgorKonovalov/Svet"
name: "Svet"
description: "Reusable Rust voxel engine: streaming 10 cm worlds ray-marched in wgpu/WGSL compute shaders, deterministic runtime edits, HRTF audio, and composable library crates."
readmeQualityOk: true
url: "https://github.com/IgorKonovalov/Svet"
homepage: "https://igorkonovalov.github.io/tags/voxel-engine/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["compute-shaders", "deterministic", "game-engine", "graphics", "procedural-generation", "ray-marching", "rust", "voxel", "voxel-engine", "wgpu"]
stars: 15
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-16T06:35:22Z"
lastCommitAt: "2026-12-21T19:51:26Z"
lastReleaseAt: "2026-11-19T07:45:12Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 70
undervaluedScore: 43
maintainers: ["IgorKonovalov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1421753151/387dde47-89ad-4e7c-921d-7db5914b41cb"
---

# Svet

**A native Rust voxel engine for worlds you dig, ray-marched on the GPU.**

[Download](#try-it-now) · [Gallery](#gallery) · [Architecture](#architecture) · [Library](#use-it-as-a-library) · [Headless & Agents](#headless-editor--agent-cli) · [Docs](https://github.com/IgorKonovalov/Svet/blob/HEAD/docs/development.md) · [@svet_voxel](https://x.com/svet_voxel)

**10 cm voxels · 1 km far-field clipmap · Deterministic integer edits · Native Rust + WGSL compute (`wgpu`)**

Svet streams worlds of small voxels you dig, fill and stamp at runtime. Near voxels ray-march directly in compute shaders with background-baked GI and daylight-transmitting stained glass; distant terrain to 1 km draws as a three-level clipmap. It is a **library workspace, not a framework** — games pick crates and own their loop. (*Svet* is Slavic for "light" and "the world".)

**Pre-alpha** · [Changelog](https://github.com/IgorKonovalov/Svet/blob/HEAD/CHANGELOG.md) · [Roadmap](https://github.com/IgorKonovalov/Svet/blob/HEAD/docs/roadmap.md) · [Budgets & NFRs](https://github.com/IgorKonovalov/Svet/blob/HEAD/docs/nfr.md)

---
