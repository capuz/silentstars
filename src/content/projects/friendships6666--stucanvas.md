---
repo: "Friendships6666/StuCanvas"
name: "StuCanvas"
description: "A modern, high-performance, Vulkan-based comprehensive engine for interactive real-time and offline scientific visualization."
originalDescription: "A modern, high-performance, Vulkan-based comprehensive engine for interactive real-time and offline scientific visualization."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Friendships6666/StuCanvas"
language: "C++"
languages: ["C++"]
languagePcts: [91]
topics: ["rendering-engine", "vulkan", "graph-algorithms", "numerical-analysis", "scientific-visualization", "interval-arithmetic", "sdl3", "geometry", "video-processing", "high-performance"]
stars: 14
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-12-30T08:45:33Z"
lastCommitAt: "2026-12-16T16:19:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 22
maintainers: ["Friendships6666"]
openGraphImageUrl: "https://opengraph.githubassets.com/f77f5ee2cb405df021293f5b86f045dbba050777e7ef7228584e3a5198dc60c8/Friendships6666/StuCanvas"
---

# StuCanvas-Reborn

StuCanvas-Reborn is a modular C++23 (`import stucanvas;`) multimedia, CAD geometry, and simulation rendering library targeting the **NVIDIA Linux** platform. Through a unified DAG scheduler and a Vulkan VRAM pool, it integrates 2D vector and typesetting, 3D industrial geometry, real-time rasterization, offline path tracing, rigid-body physics, and hardware video encoding behind a single module interface.

---

## Implemented Modules and Features

| Module name | Core backends | Implemented features |
| :--- | :--- | :--- |
| `stucanvas.geometry` | OpenCASCADE 7.9.3, CGAL 6.2.1, Manifold 3.4.1 | Parametric primitives, 2D profile extrusion/revolution/lofting/sweeping, boolean operations (union/intersection/difference), chamfering/filleting, polygon mesh topology, and normal splitting by a 35° crease angle |
| `stucanvas.svgx` | Skia (Ganesh Vulkan), Typst (Rust FFI) | SVGX vector node parsing and `TrimPath` path animation; Typst typesetting and math formula rendering into GPU image textures |
