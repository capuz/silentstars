---
repo: "xKumorio/ModernCore"
name: "ModernCore"
description: "Direct3D 11.1 GPU-driven renderer and decoupled sub-tick engine for GTA: San Andreas 1.0 US & SA-MP. True 3D 1500-3000+ FPS without framegen: 1000Hz RawInput, GPU Hi-Z culling, Mega-Draw, SSE2 math, native DX11 HBAO."
readmeQualityOk: true
url: "https://github.com/xKumorio/ModernCore"
homepage: "https://t.me/softik_inquisitor"
language: "C++"
languages: ["C++"]
languagePcts: [97]
topics: ["ambient-occlusion", "asi-plugin", "cpp17", "d3d11", "directx11", "fps-boost", "game-engine", "gpu-driven", "gta-sa", "gta-san-andreas"]
stars: 99
forks: 22
openIssues: 50
closedIssues: 150
watchers: 0
contributors: 9
recentReleases: 5
createdAt: "2026-12-11T14:19:29Z"
lastCommitAt: "2026-12-26T20:40:13Z"
lastReleaseAt: "2026-12-20T04:41:08Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 39
maintainers: ["xKumorio", "xxnetme", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c82c1e1fac99342663959f032f2ae0b0e2c7bf00abfb0288ad00f69783d223f/xKumorio/ModernCore"
---

# ModernCore

**Direct3D 11.1 GPU-driven renderer & decoupled sub-tick engine for GTA: San Andreas**  
Built for **GTA:SA 1.0 US & SA-MP** (`ModernCore v1.4`, by Softik Inquisitor)

**Made by the community**

[**▶ Watch on YouTube**](https://www.youtube.com/watch?v=_a0-gudJoJQ)

**English** | [**Русский**](https://github.com/xKumorio/ModernCore/blob/HEAD/README_RU.md)

---

## What is this

GTA: San Andreas is a 2004 single-threaded DirectX 9 game. On a modern PC in crowded areas or big PvP fights, your GPU sits at 10-15% usage while one CPU core chokes on 2,000 draw calls per frame, old DX9 driver emulation, and PS2-era CPU occlusion. Even if you somehow push 300+ FPS, physics, swimming, and car braking break because game logic is hardcoded to 1 frame = 1 tick.

**ModernCore** is a standalone x86 `.asi` plugin (95,916 lines of C++20 and HLSL) for **GTA:SA 1.0 US and SA-MP** that moves the entire game onto Direct3D 11.1, splits simulation from rendering, and moves world batching and occlusion onto the GPU.
