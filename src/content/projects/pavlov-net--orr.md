---
repo: "pavlov-net/orr"
name: "orr"
description: "Experimental OpenPBR Raytracing Renderer"
readmeQualityOk: true
url: "https://github.com/pavlov-net/orr"
homepage: "https://orr.graphics/"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["openpbr", "game-engine", "metal", "vulkan", "real-time"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-10-30T18:42:12Z"
lastCommitAt: "2026-12-28T15:49:36Z"
lastReleaseAt: "2026-12-17T17:52:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 57
maintainers: ["stuartparmenter", "dependabot[bot]", "mate-h"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e443fed1d4c579ebb38f3bd0d156d46ffd59ae76e4f14a49babd8741c0718c0/pavlov-net/orr"
---

orr (OpenPBR Raytracing Renderer) is an experimental path-tracing renderer for Rust, Vulkan, and
Apple silicon (Metal 4), built around OpenPBR materials and aimed at today's top-end GPUs and
tomorrow's hardware.

It starts from one question: *what would you build if you were starting now and looking ahead?*
All lighting is path traced, geometry is meshlets from the start, the GPU decides what to draw and
stream, and assets cook ahead of time into GPU-ready formats. There is no shadow-map fallback and
no legacy raster path carried along.

[Docs & Guides](https://orr.graphics/) ·
[Features](https://orr.graphics/start/features/) ·
[Setup](https://orr.graphics/start/setup/) ·
[Rust API](https://orr.graphics/rust/) ·
[Discord](https://discord.orr.graphics)

> **Note**
>
> orr is in early development. Expect breaking changes to its APIs, asset formats and crate
> layout at any time.
