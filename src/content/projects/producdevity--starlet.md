---
repo: "Producdevity/starlet"
name: "starlet"
description: "GameCube and Wii SDK layer for native decompilation and recompilation ports on Linux ARM handhelds. Translates GX to OpenGL ES 3.1 and covers disc, memory card, audio, input and OS services."
readmeQualityOk: true
url: "https://github.com/Producdevity/starlet"
language: "C++"
languages: ["C++"]
languagePcts: [98]
topics: ["aarch64", "arm64", "decompilation", "gamecube", "gles31", "handheld", "handheld-gaming", "linux", "mali", "opengl-es"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-11-10T17:28:54Z"
lastCommitAt: "2026-12-15T10:04:54Z"
lastReleaseAt: "2026-12-08T14:40:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 57
maintainers: ["Producdevity"]
openGraphImageUrl: "https://opengraph.githubassets.com/78f516811f87b0e26daa8cc7de8343775e111d41c0b23fb0596564f9dca6cb23/Producdevity/starlet"
---

Starlet is a source-level GameCube and Wii compatibility layer for decompilation
ports to Linux ARM handhelds: OpenGL ES 3.1 on Mali-class GPUs, the firmware's
SDL2, and about 1 GB of RAM.

It holds the GX graphics stack, disc handling and SDL services that the
[ports below](#ports) share:

- `starlet::gx` (`starlet_gx`) decodes the GX command stream (BP, CP and XF
  registers, display lists, vertex arrays) and models GX vertex processing,
  transforms, TEV, textures, rasterization, pixel operations and EFB copies.
  C++17, no other dependencies.
- `starlet::gx_gles` (`starlet_gx_gles`) draws that model with OpenGL ES 3.1.
- `starlet::disc` (`starlet_disc`) reads GameCube and Wii disc images (ISO/GCM,
  and WIA and RVZ stored or with Zstandard), parses the FST and runs the
  first-launch setup that extracts a supported disc into a port's `gamedata/`.
  C++17, with the pinned Zstandard decoder in `third_party/zstd`.
- `starlet::card` (`starlet_card`) keeps memory cards as Dolphin GCI folders and
  serves them as the SDK's CARD calls (source ports) or as formatted card images
  (EXI card models). C++17, no other dependencies.
