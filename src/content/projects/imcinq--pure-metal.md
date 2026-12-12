---
repo: "imCinq/pure-metal"
name: "pure-metal"
description: "Native Metal renderer for Minecraft Java on Apple Silicon Macs, with optional built-in shaders, MetalFX upscaling, and Sodium & Distant Horizons support."
readmeQualityOk: true
url: "https://github.com/imCinq/pure-metal"
homepage: "https://www.curseforge.com/minecraft/mc-mods/pure-metal"
language: "Java"
languages: ["Java", "Objective-C"]
languagePcts: [53, 41]
topics: ["fabric", "fps", "macos", "metal", "minecraft", "apple-silicon", "fabric-mod", "rendering", "sodium"]
stars: 31
forks: 2
openIssues: 0
closedIssues: 3
watchers: 4
contributors: 2
recentReleases: 10
createdAt: "2026-10-24T19:10:41Z"
lastCommitAt: "2026-12-12T21:30:38Z"
lastReleaseAt: "2026-11-19T12:53:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 49
maintainers: ["imCinq"]
openGraphImageUrl: "https://opengraph.githubassets.com/c64b77072cc025caefc771f34c9c588ecd690ad7a8e15a734261b15d270a1b18/imCinq/pure-metal"
---

# Pure Metal

A native Metal renderer for Minecraft on Apple Silicon Macs with built-in shaders. Vanilla visuals and much higher FPS on Apple's Metal API instead of OpenGL, or turn on **Shaders** for real shadows, volumetric clouds and reflective water.

[Shaders](#shaders) · [Install](#install) · [Performance](#performance) · [Requirements](#requirements)

- **[Shaders](#shaders):** Built in and optional, from Low to Ultra: real sun shadows, a real sky with sunsets, volumetric clouds with cloud shadows, reflective water, glow and light shafts. High and Ultra add aurora nights, rainbows after rain, wet ground and colored block lighting. Off costs nothing.
- **Faster terrain:** [Fast Terrain](#fast-terrain) (macOS 15+) and [Terrain LOD](#more-options) at render distance 16+, on by default. Fast Terrain cuts terrain GPU work roughly in half with the same visuals, and Terrain LOD simplifies distant blocks and foliage.
- **[Smoother chunk loading](#smoother-chunk-loading):** Cuts stutter while exploring and flying, plus optional **Faster World Generation** for singleplayer. Paces background chunk builds and finishes terrain uploads between frames.
