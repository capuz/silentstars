---
repo: "deynesdev/Protonida"
name: "Protonida"
description: "Protonida — Run XBOX Series X/S games on Linux (Wine/Proton + vkd3d-proton new structurizer + RB-tree wineserver)"
readmeQualityOk: true
url: "https://github.com/deynesdev/Protonida"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 111
recentReleases: 0
createdAt: "2026-11-26T10:45:44Z"
lastCommitAt: "2026-11-29T12:23:15Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["deynesdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff47351f5830172800dd21c0842b98466ded85cb028a6bd974ceb5a14d5d9bfa/deynesdev/Protonida"
---

# Protonida

**Xbox Series X|S compatibility layer tuned for Linux, Wine + `vkd3d-proton`, and 6 GB NVIDIA RTX GPUs**

*Native x64 execution • RDNA 2 → DXIL shader translation • Hardware Ray-Traced GI & Reflections • Zero CPU emulation*

---

## Overview

**Protonida** runs the Xbox Series X|S version of one game on a Linux PC. It does not emulate the console's CPU: the game's own x64 code runs under Wine, and its graphics calls go to `vkd3d-proton` (D3D12 on Vulkan) after the console's RDNA 2 shaders are translated to DXIL. It is a standalone, Linux-first fork of [VIctory](https://github.com/Marvisak/VIctory), aimed at **6 GB NVIDIA laptop GPUs**.

The goal is Series S picture quality at a steady 30 FPS. **It is far from that today** (about 5 FPS, see below). This is a work in progress for people who want to help, not a way to play the game yet.

> **Disclaimer:** This repository contains **no game files, binaries, keys, or assets**. You must supply your own legally obtained files. Protonida is not affiliated with or endorsed by any game developer, publisher, or console manufacturer.

---
