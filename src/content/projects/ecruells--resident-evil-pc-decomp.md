---
repo: "ecruells/resident-evil-pc-decomp"
name: "resident-evil-pc-decomp"
description: "Resident Evil 1 PC Port Decomp"
readmeQualityOk: true
url: "https://github.com/ecruells/resident-evil-pc-decomp"
language: "C++"
languages: ["C++"]
languagePcts: [82]
stars: 224
forks: 30
openIssues: 24
closedIssues: 27
watchers: 7
contributors: 3
recentReleases: 4
createdAt: "2026-05-28T12:31:59Z"
lastCommitAt: "2026-12-29T17:50:39Z"
lastReleaseAt: "2026-11-04T18:41:32Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 86
undervaluedScore: 31
maintainers: ["ecruells", "github-actions[bot]", "BrianBGamblin"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b0588a0ebae0ebcd2d154cd6d0c28de0d0824f4cb09ae392f778097bc29d1f8/ecruells/resident-evil-pc-decomp"
fundingLinks: ["GITHUB:https://github.com/ecruells"]
---

# Resident Evil 1 for PC Decompilation

## Introduction

This is a decompilation Resident Evil 1 for PC released in 1997. The original game code, reverse-engineered from the Ghidra decompilation of the 1997 executable, is rebuilt on a modern rendering layer, for **two platforms**:

| Platform | Renderer | Audio | FMV |
|---|---|---|---|
| Windows (Win32) | Direct3D 11 | XAudio2 | MCI |
| Linux (SDL2 + OpenGL 3.3) | OpenGL core | SDL2 mixer | ffmpeg (Cinepak AVI) |

Both builds share every line of game logic; only the platform layer and the renderer backend differ (`src/marni/MarniDX.cpp` vs `MarniDX_GL.cpp`, `src/platform/win32/` vs `src/platform/linux/`). The GL backend is written against the GLES-3-compatible subset so the same code can be repointed at Android/Switch later.

**The port is functional-complete**: the entire original game is playable —
every room, enemy, cutscene, FMV, menu and ending. Extensive playtesting
confirms it behaves like the original release.

The DirectX 5.0 wrapper of the original (Capcom's *Marni System*, built on
DirectDraw/DirectSound) is re-implemented on top of those backends
(`src/marni/`)
