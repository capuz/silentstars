---
repo: "PaulWang-conser/openjaxTur"
name: "openjaxTur"
description: "JAX finite-difference solver for compressible Navier-Stokes on structured CGNS meshes"
readmeQualityOk: true
url: "https://github.com/PaulWang-conser/openjaxTur"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 11
forks: 3
openIssues: 10
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2026-12-18T01:30:27Z"
lastCommitAt: "2026-12-20T09:35:46Z"
lastReleaseAt: "2026-12-20T09:36:26Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 47
maintainers: ["PaulWang-conser", "ouyangjiahong26", "zhanghongfeix"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6c20d35201d3f02d9a75b8e96b6e116bd19c6c17804e861a145194e6607795f/PaulWang-conser/openjaxTur"
---

# openjaxTur

English | [中文](https://github.com/PaulWang-conser/openjaxTur/blob/HEAD/README.zh.md)

``openjaxTur`` is a JAX finite-difference solver for the compressible Navier–Stokes equations on structured CGNS meshes (single-zone or multi-zone). It solves the five conservative variables with explicit SSP-RK3 time stepping, WENO / UP7 / hybrid reconstruction, viscous terms with CD6/CD8 derivatives, several turbulence and subgrid models, and a digital-filter turbulent inflow.

**Version 1.1.0.** Current scope: CGNS meshes only (no built-in meshes; the example case generates its mesh with a script). Multi-block meshes automatically spread their blocks over all visible GPUs; single-zone meshes run on one device. See the [v1.1.0 release notes](https://github.com/PaulWang-conser/openjaxTur/releases/tag/v1.1.0) for the GPU-memory reductions in this release.
