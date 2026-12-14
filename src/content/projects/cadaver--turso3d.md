---
repo: "cadaver/turso3d"
name: "turso3d"
description: "Experimental 3D / game engine"
readmeQualityOk: true
url: "https://github.com/cadaver/turso3d"
language: "C++"
languages: ["C++"]
languagePcts: [97]
topics: ["3d", "cplusplus", "game-engine", "opengl", "emscripten"]
stars: 338
forks: 34
openIssues: 0
closedIssues: 11
watchers: 13
contributors: 4
recentReleases: 0
createdAt: "2015-03-18T14:58:29Z"
lastCommitAt: "2026-12-14T19:53:29Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 95
undervaluedScore: 34
maintainers: ["cadaver"]
openGraphImageUrl: "https://opengraph.githubassets.com/b10bf3fb861be29e25f642d741ab4bb332fafa9ef0c57a757d17fa27352feaa7/cadaver/turso3d"
---

# Turso3D

Experimental C++ 3D / game engine technology partially based on the Urho3D codebase. Expected to remain in an immature or "toy" state for the time being. Development including some library integrations and editor assisted by Claude Opus 5.5.

- OpenGL 3.3 (WebGL2 on web build) / SDL3
- Forward+ rendering, currently up to 255 lights in view
- Hybrid node / component scene model; nodes can contain drawable, physical and logic components, one per category
- Multithreading to speed up view preparation, as well as running physics, animation and threadable logic updates concurrently with rendering
- Caching of static shadow maps
- Software rasterized occlusion that works on both the octree hierarchy and individual drawables
- Automatic static instancing (both opaque and alpha), skinned instancing (not on WebGL2) and merging of billboard draws with same state
- SSAO
- Library integrations: cgltf for GLB/GLTF loading, Dear ImGui for UI, Jolt for physics, meshoptimizer for occluder model generation and MojoAL for positional audio
- NinjaSnowWar from Urho3D ported as a C++ example game
- Basic scene editor
