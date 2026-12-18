---
repo: "riccqi/ciderlight"
name: "ciderlight"
description: "Native Apple Metal rendering backend and shader pipeline for Minecraft."
readmeQualityOk: true
url: "https://github.com/riccqi/ciderlight"
language: "Java"
languages: ["Java", "Metal"]
languagePcts: [63, 21]
topics: ["minecraft"]
stars: 60
forks: 4
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 4
recentReleases: 8
createdAt: "2026-10-05T09:17:12Z"
lastCommitAt: "2026-12-18T05:40:37Z"
lastReleaseAt: "2026-12-15T07:55:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 41
maintainers: ["riccqi", "bryanhorstmann", "ByteV0rtex"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa8562f4340d31b7180220dac0119a6b47ffa23ddd9cef20e17da6934995a42b/riccqi/ciderlight"
---

# Ciderlight

A Fabric (and NeoForge, beta) mod for Minecraft Java **26.4.1** (and still **26.3**) that adds a native **Apple Metal** rendering backend and a
built-in, Metal-native shader pipeline.

Download from [CurseForge](https://www.curseforge.com/minecraft/mc-mods/ciderlight).

Minecraft 26.3 split its renderer into swappable backends (OpenGL and Vulkan). Ciderlight adds a third that talks to
Metal through a small Objective-C bridge (`src/main/native/ciderlight.m`) called via Java's FFM API. The game's GLSL
shaders are compiled to SPIR-V and translated to Metal Shading Language with SPIRV-Cross, so vanilla rendering,
resource packs and core-shader packs keep working.

## Performance

M1 Pro, 1708x960, render distance 16, vsync off, same jungle scene:

| Configuration                    | Median FPS | 1% low |
|----------------------------------|-----------:|-------:|
| Vanilla OpenGL                   |       95.4 |   26.5 |
| Ciderlight, shaders off          |      215.7 |  109.2 |
| Ciderlight, shaders on           |      191.9 |  126.5 |
| Ciderlight, shaders on, raining  |      160.9 |  103.1 |
