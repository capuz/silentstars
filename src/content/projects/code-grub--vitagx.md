---
repo: "Code-Grub/VitaGX"
name: "VitaGX"
description: "Open graphics layer for GXM: a thin native C graphics library for PS Vita homebrew"
readmeQualityOk: true
url: "https://github.com/Code-Grub/VitaGX"
language: "C"
languages: ["C"]
languagePcts: [94]
topics: ["c", "gpu", "graphics-library", "gxm", "homebrew", "ps-vita", "psvita", "shader-compiler", "vita-homebrew", "vitasdk"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-23T06:44:51Z"
lastCommitAt: "2026-12-29T00:13:07Z"
lastReleaseAt: "2026-12-28T23:34:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 55
maintainers: ["Code-Grub"]
openGraphImageUrl: "https://opengraph.githubassets.com/83fd19ccc4af5718789da83a7c2677f030cbe9c6648d33eec58f56460947dead/Code-Grub/VitaGX"
---

Vita GX has two parts. Use either one alone, or both together:

- **vgx** is a small C library that talks to GXM, the Vita's own graphics
  API, directly. It works in the spirit of Citro3D on the 3DS, with no
  OpenGL layer in between.
- **vcg** compiles Cg shaders to `.gxp`, on your PC or on the Vita while your
  program runs. It needs no Sony files and no `libshacccg.suprx`.

| You want to | Start here |
|---|---|
| Write a new game or port on GXM | [Getting started](#getting-started) |
| Compile shaders on your PC | [Compiling shaders](#compiling-shaders) |
| Drop `libshacccg.suprx` from a vitaGL port | [Keeping vitaGL](https://github.com/Code-Grub/VitaGX/blob/HEAD/docs/porting.md#keeping-vitagl) |
| Move a game from vitaGL to vgx | [Porting guide](https://github.com/Code-Grub/VitaGX/blob/HEAD/docs/porting.md) |

## Screenshots

All captured on a PS Vita, from [`examples/showcase`](https://github.com/Code-Grub/VitaGX/blob/HEAD/examples/showcase). Every
shader in it is compiled with vcg.

| | |
|:---:|:---:|
|  |  |
| Shadow map, mirrored floor and 4x MSAA | 960 lit cubes with shadows, one draw each |
|  |  |
| 2D with vgx2d | Render to texture, blurred for the glow |
