---
repo: "Anime-Vanguards/roblox-object-renderer"
name: "roblox-object-renderer"
description: "Offline Roblox 3D renderer: renders models, places and recorded scenes the way Roblox Studio draws them"
readmeQualityOk: true
url: "https://github.com/Anime-Vanguards/roblox-object-renderer"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["luau", "renderer", "roblox", "roblox-studio", "rust", "wgpu"]
stars: 35
forks: 10
openIssues: 1
closedIssues: 10
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-11-06T18:49:20Z"
lastCommitAt: "2026-12-02T09:11:55Z"
lastReleaseAt: "2026-11-23T13:18:55Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 48
maintainers: ["Pyseph", "revvy02", "Yuruzuu"]
openGraphImageUrl: "https://opengraph.githubassets.com/290c9660cd0fd173e8fa0dcbd7eb0de78634fd9d5fdb598ea39a60e691a96cf7/Anime-Vanguards/roblox-object-renderer"
---

# ror — Offline Renderer for Roblox 3D Objects

`ror` renders Roblox 3D assets offline without opening Roblox Studio or launching a client. It accepts `.rbxm` / `.rbxmx` models, `.rbxl` / `.rbxlx` places, `.rbx` archives of either, Roblox asset IDs, live exports from an open Studio window, and `.luau` scripts.

Output targets Roblox Studio at maximum graphics quality (quality level 21, `Future` lighting), calibrated against captures from a dedicated Studio instance. A background render service keeps the GPU device, pipelines, meshes, textures, and parsed models warm in memory so many processes can render in parallel.

> **Note**
>
> Nearly all of the code in this repository was written by Anthropic's Claude under maintainer direction. The output is measured against Roblox Studio captures and backed by automated tests, but Claude wrote almost all of the implementation.
