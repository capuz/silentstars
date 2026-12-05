---
repo: "beamzorg/beamz"
name: "beamz"
description: "GPU-accelerated FDTD Python framework for fast, differentiable, large scale 2D/3D electromagnetic simulations and photonic inverse design."
readmeQualityOk: true
url: "https://github.com/beamzorg/beamz"
homepage: "https://www.beamz.tech"
language: "Python"
languages: ["Python"]
languagePcts: [82]
topics: ["electromagnetics", "fdtd", "inverse-design", "photonics", "physics", "simulation", "nanophotonics", "gpu-acceleration", "jax", "compact-model"]
stars: 139
forks: 31
openIssues: 57
closedIssues: 92
watchers: 4
contributors: 14
recentReleases: 0
createdAt: "2025-05-08T02:17:32Z"
lastCommitAt: "2026-12-05T19:31:58Z"
lastReleaseAt: "2026-05-26T00:37:00Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 91
undervaluedScore: 44
maintainers: ["ultronfive", "QuentinWach", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/979745327/64fd2333-a688-46b2-a715-bc8c3e4cacbe"
---

[Homepage](https://www.beamz.tech) / [Documentation](https://www.beamz.tech/docs/getting-started/) / [Example Library](https://www.beamz.tech/simulation-examples)

## Core Features
- **Python-first** with an intuitive and **familiar API**.
- **Free and open-source** FDTD simulation in **true 2D and 3D**.
- **GPU-accelerated**, achieving high **GCUPS performance**.
- **Multi-GPU** runs, handling **large-scale simulations** with _billions of cells_.
- CPU-capable for **fast prototyping**, even on your laptop.
- Dedicated CUDA backend for acceleration beyond default JAX.
- **CPML**, absorbing layers and PEC boundaries.
- **Unidirectional mode sources** (single freq. and broadband, Huygens fields + TFSF, TE/TM).
- **3D Gaussian sources**, e.g. for grating coupler simulations.
- **DFT monitors** and S-parameter extraction workflow for compact modeling.
- Integrated **FDFD mode solver** and **rasterization module**.
- Regular and **rectilinear meshing**.
- Full-tensor and diagonal Farjadpour (polarized averaging) **subpixel-smoothing**.
- Simple **GDS**, **Gmsh** and **STL** import and export.
- Streamlined, integrated **parametric design** module.
