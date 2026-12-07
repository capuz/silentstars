---
repo: "fenghuayumo/photara-studio"
name: "photara-studio"
description: "a powerful and efficient 3d spatial capture tool , video/image to splat to mesh ,cross-vendor, Vulkan or CUDA"
readmeQualityOk: true
url: "https://github.com/fenghuayumo/photara-studio"
language: "C++"
languages: ["C++"]
languagePcts: [80]
topics: ["3d-gaussian-splatting", "3d-reconstruction", "3dgs", "computer-graphics", "computer-vision", "cpp", "cuda", "photogrammetry", "structure-from-motion", "vulkan"]
stars: 44
forks: 7
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-09-14T01:23:26Z"
lastCommitAt: "2026-12-07T14:03:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 33
maintainers: ["fenghuayumo", "fhymyang"]
openGraphImageUrl: "https://opengraph.githubassets.com/72e54798e5de414feb6a71441ff1a01193ec23028084d7c4b0548a9418c8e79d/fenghuayumo/photara-studio"
discussionCount: 1
---

**Photara** is an open-source C++20 photogrammetry and 3D Gaussian Splatting
system with CUDA and Vulkan training backends. Built for fast training on
Windows, Linux, and Apple Silicon Macs, it turns photographs or video into Gaussian scenes, meshes,
and textured assets through **Photara Studio** or the `photara` CLI.

  · <a href="https://github.com/fenghuayumo/photara-studio/issues">Report an issue</a>

## Features

- **CUDA and Vulkan training** — choose a GPU backend for 3D Gaussian Splatting;
  train and preview scenes in Photara Studio.
- **Windows, Linux, and macOS** — use the desktop editor or command-line pipeline;
  the macOS build uses Vulkan and requires macOS 27.0+ and Apple M2 or later.
- **Designed for fast training** — GPU-accelerated rasterization and optimized
  training pipelines reduce work per iteration. Performance depends on hardware,
  scene, and settings.
- **Flexible 3DGS editing** — edit Gaussian scenes in Studio, manage and
  combine multiple models, and export the result.
- **3DGS and mesh viewer** — open and inspect Gaussian and mesh models directly
  in the viewport, without running reconstruction.
