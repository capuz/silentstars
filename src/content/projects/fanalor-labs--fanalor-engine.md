---
repo: "Fanalor-Labs/Fanalor-Engine"
name: "Fanalor-Engine"
description: "Open source 2D/3D graphics/game engine made in Rust"
readmeQualityOk: true
url: "https://github.com/Fanalor-Labs/Fanalor-Engine"
homepage: "http://fanalor.dev/Fanalor-Engine/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["engine", "game-engine", "graphics-engine", "open-source", "optimization", "2d", "3d", "rust", "rust-community", "rust-lang"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2025-12-22T10:31:51Z"
lastCommitAt: "2026-12-12T18:51:36Z"
lastReleaseAt: "2026-12-09T12:21:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 80
maintainers: ["claude", "R4F405"]
openGraphImageUrl: "https://opengraph.githubassets.com/77b5a2e5aa0af7fcd3dd052658e88c616e69a772a36b629f436ee90ebb3a73d1/Fanalor-Labs/Fanalor-Engine"
---

# Fanalor Engine

A 2D/3D game engine written in Rust on top of [`wgpu`](https://github.com/gfx-rs/wgpu) (Vulkan, Metal, DX12, GL, WebGPU) and [`winit`](https://github.com/rust-windowing/winit).

> **Status: 0.5.1 — 3D beside 2D.** It has an editor, a player, native and
> web export, multiplayer over UDP and WebSocket, and games written as Rust
> crates the editor hot reloads. 0.5 adds 3D as a parallel subsystem in the
> same engine and the same `World`: its own transform, cameras and
> depth-tested pass with PBR materials, lights, cascaded shadows and
> image-based light; its own physics with characters and joints; glTF
> models with their animations and skins; the editor's 3D view; mouse look,
> 3D sound and 3D networking; 2D sprites, scenes and HUDs in the 3D world;
> `cargo xtask new-game --3d` and the networked 3D sample `courtyard`. 2D
> draws as it did, its types now named for their dimension (`Transform2D`,
> …; `cargo xtask migrate` updates a project).
