---
repo: "NCrashed/roxlap"
name: "roxlap"
description: "Rust portable reimplementation of Ken Silverman's voxel engline"
readmeQualityOk: true
url: "https://github.com/NCrashed/roxlap"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 9
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-28T22:54:03Z"
lastCommitAt: "2026-12-29T23:04:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 55
maintainers: ["NCrashed", "Aminion"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ac1613fcc9562e569509d8b71ebc25ab6b6173c3ae7266c6a30717916573e55/NCrashed/roxlap"
---

# roxlap

An independent Rust voxel engine that reads
[Ken Silverman's Voxlap](http://advsys.net/ken/voxlap.htm) file formats,
grown into a small **voxel-scene engine**. The CPU renderer is a
clean-room per-pixel 3D-DDA over a brickmap — it runs anywhere with no
GPU and no C dependency; an **optional WGPU compute-shader renderer**
sits alongside it behind one unified facade with automatic CPU fallback.
On top is a **multi-grid scene graph** — f64 world placement +
quaternion rotation, chunk streaming + procedural generation, serde
snapshots, and real-time edit + screen→world picking APIs. One Cargo
workspace, Linux / macOS / Windows + wasm, idiomatic safe Rust with
per-architecture SIMD. Dual MIT/Apache-2.0, commercial use included.
