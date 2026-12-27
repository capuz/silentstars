---
repo: "colbyshores/turok"
name: "turok"
description: "Native PC/3DS port of Turok: Dinosaur Hunter (N64) from the original engine source. State-driven native renderer (OpenGL on PC, Citro3D/PICA200     on 3DS) - no GBI/Fast3D. Source only; supply your own ROM."
readmeQualityOk: true
url: "https://github.com/colbyshores/turok"
language: "C"
languages: ["C"]
languagePcts: [72]
topics: ["citro3d", "homebrew", "n64", "nintendo-3ds", "turok", "linux", "opengl", "pc"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-06-14T20:49:58Z"
lastCommitAt: "2026-12-27T16:30:15Z"
lastReleaseAt: "2026-12-26T19:04:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 61
maintainers: ["colbyshores"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e9e707efc22079c084dbcb8d19f1963a4d0bfed6873d46e2427bbfa50017193/colbyshores/turok"
---

# Turok: Dinosaur Hunter — PC / Nintendo 3DS Port

An unofficial port of *Turok: Dinosaur Hunter* (Nintendo 64, 1997) to PC (Linux) and the Nintendo 3DS.

It is built from the **original Iguana/Acclaim engine source code** (the C source that surfaced in the 2018
leak), not from a decompilation or a ROM hack. The game logic, AI, animation, collision, sound and saves are the
original code. What is new is the platform layer: a **native renderer** (OpenGL on PC, Citro3D/PICA200 on 3DS)
that replaced the N64 display lists, the libultra shims, audio output, input, and the options added for these
platforms.

**No game data is included.** You need your own dump of the US v1.2 cartridge. The HD textures are the
iDDQD pack, which you download yourself to build from source (see [HD textures](#hd-textures-the-iddqd-pack)).

| PC renderer, warp 2000 | PC renderer, warp 6000 (boss arena) |
|---|---|
|  |  |

(Headless 640x480 captures from the PC build with the original textures and no effects.)

The original look above, 2.4.0 with everything on below, from the same spots:

| Mirror water | New models, ground detail, draw distance |
|---|---|
|  |  |
