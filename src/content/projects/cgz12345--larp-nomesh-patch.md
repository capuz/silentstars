---
repo: "cgz12345/larp-nomesh-patch"
name: "larp-nomesh-patch"
description: "Compute-based Mesh Shader emulation, No-Barycentrics, & Non-RT compatibility patch for LARP (Volta V100 / Pascal GTX 10xx / AMD RDNA 1)"
readmeQualityOk: true
url: "https://github.com/cgz12345/larp-nomesh-patch"
language: "HLSL"
languages: ["HLSL", "Rust"]
languagePcts: [76, 22]
stars: 124
forks: 11
openIssues: 84
closedIssues: 8
watchers: 5
contributors: 1
recentReleases: 10
createdAt: "2026-12-05T10:17:37Z"
lastCommitAt: "2026-12-13T12:55:46Z"
lastReleaseAt: "2026-12-10T06:47:59Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 82
undervaluedScore: 27
maintainers: ["cgz12345"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a665cdabb8a6dfb5e0ce9e6ad3a9bd55d7bc649eeae5fe31ecd1877b80e3d1b/cgz12345/larp-nomesh-patch"
discussionCount: 16
---

# Vodka NoMesh

[**Download v0.8.5 for Windows x64**](https://github.com/cgz12345/larp-nomesh-patch/releases/tag/v0.8.5) · [Release notes](https://github.com/cgz12345/larp-nomesh-patch/blob/HEAD/docs/releases/v0.8.5.md) · [Previous release v0.8.4](https://github.com/cgz12345/larp-nomesh-patch/releases/tag/v0.8.4)

Vodka NoMesh translates mesh shader work into compute and raster passes for Direct3D 12 GPUs without native mesh shaders. It also includes compatibility paths for missing barycentrics and ray tracing.

| Choose | When to use it | Executable |
| --- | --- | --- |
| **Vodka v0.8.5** · latest public release | Vodka 0.7.0 runtime, Radeon lighting changes and Mesh batch optimizations. Keep v0.8.4 available for rollback. | `vodka.exe` |
| [LARP v0.7.0](https://github.com/cgz12345/larp-nomesh-patch/tree/larp-patch) | Use the original LARP release if it runs better on your system or you need a comparison. | `larp.exe` |

> **v0.7.1 was withdrawn** after reports of crashes and rendering regressions. I released it without enough gameplay testing, and I’m sorry for the time you spent troubleshooting. Please keep your saves and shader cache when changing versions.
