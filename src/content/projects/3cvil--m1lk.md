---
repo: "3cvil/M1LK"
name: "M1LK"
description: "M1LK: Xbox Series compatibility runtime for Windows, aiming to make it playable on low-end NVIDIA PCs (8 GB VRAM, limited RAM): 30-60 fps and settings that really change performance."
readmeQualityOk: true
url: "https://github.com/3cvil/M1LK"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["directx12", "emulator", "nvidia", "xbox", "compatibility-layer", "d3d12", "gdk", "low-end-pc", "ray-tracing", "rtx"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-26T17:59:29Z"
lastCommitAt: "2026-11-28T12:08:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 37
maintainers: ["3cvil"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473506628/ee559a3b-a5e0-407c-85f7-b914b4d24515"
---

# M1LK

     

M1LK is an Xbox Series compatibility runtime for Windows x64, written in Rust and tuned for
**low-end NVIDIA PCs: 8 GB of VRAM and 16 GB of system RAM**. It is based on
[VIctory](https://github.com/Marvisak/VIctory) and the [DexNom fork](https://github.com/DexNom/VIctory).
It loads an Xbox Series title's x86-64 executable from an installation you supply, implements the
GDK / XGameRuntime platform services underneath it, and translates its `d3d12_xs` GPU work to desktop
Direct3D 12. M1LK targets NVIDIA only; AMD users should use other projects.

## Aim

**Make the title playable for as many people as possible on low-end NVIDIA PCs**: cards with
8 GB of VRAM or less and PCs with limited system RAM (16 GB, and less where possible).
