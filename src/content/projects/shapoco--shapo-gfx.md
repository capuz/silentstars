---
repo: "shapoco/shapo-gfx"
name: "shapo-gfx"
description: "2D/3D Graphics Libraries for Embedded Systems"
readmeQualityOk: true
url: "https://github.com/shapoco/shapo-gfx"
language: "C++"
languages: ["C++"]
languagePcts: [86]
stars: 138
forks: 3
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-09-13T00:48:23Z"
lastCommitAt: "2026-12-28T14:38:28Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 30
maintainers: ["shapoco"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1367858438/04ac2245-2db7-41a3-ad05-39b38485a138"
discussionCount: 3
---

# ShapoGFX

English | [日本語](https://github.com/shapoco/shapo-gfx/blob/HEAD/README.ja.md)

ShapoGFX is a 2D/3D graphics library for embedded systems.

It is written in C++17, does not depend on any particular CPU architecture, and
runs on the ESP32, ESP32-S3, ESP32-P4, RP2040, RP2350 and others.

It provides a 2D drawing API with alpha blending and affine transforms, and a
scanline 3D drawing API with texture mapping and custom shaders.

2D armatures and animations exported from DragonBones, and animated glTF models
exported from Blender and similar tools, can be converted to C++ code and
imported, so the library works well with existing assets and AI-assisted
modeling.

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
