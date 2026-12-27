---
repo: "shapoco/shapo-gfx"
name: "shapo-gfx"
description: "2D/3D Graphics Libraries for Embedded Systems"
readmeQualityOk: true
url: "https://github.com/shapoco/shapo-gfx"
language: "C++"
languages: ["C++"]
languagePcts: [86]
stars: 132
forks: 3
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-09-13T00:48:23Z"
lastCommitAt: "2026-12-27T07:48:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 30
maintainers: ["shapoco"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1367858438/04ac2245-2db7-41a3-ad05-39b38485a138"
discussionCount: 2
---

# ShapoGFX

English | [日本語](https://github.com/shapoco/shapo-gfx/blob/HEAD/README.ja.md)

ShapoGFX is a 2D/3D graphics library for embedded systems.

It provides a 2D drawing API with alpha blending and affine transforms, and a
scanline 3D drawing API with texture mapping and custom shaders.

The library itself never allocates memory dynamically; it works from an arena
the application hands it at initialization, so it runs reliably in embedded
environments with little memory.

## Highlights

### Pixel formats

- GRAY1
- RGB444
- ARGB4444
- RGB565_SWAPPED (for common 16-bit display interfaces)
- RGB565 (opt-in)

Unused formats can be compiled out.

### 2D graphics

- Shapes, lines, polygons and images
- 2D rig animation converted from DragonBones or SVG
- Text in GFXfont and LVGL fonts
- Alpha blending, additive blending, color-key transparency
- Affine transforms (rotation, scaling, translation)
