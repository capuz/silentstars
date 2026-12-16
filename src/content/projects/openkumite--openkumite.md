---
repo: "openkumite/openkumite"
name: "openkumite"
description: "🥋 Open-source 3D fighting game engine in Rust 🦀 · YouTube ▶ https://youtube.com/%40portvex"
readmeQualityOk: true
url: "https://github.com/openkumite/openkumite"
homepage: "https://openkumiteengine.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["fighting-game", "game-engine", "ggrs", "gltf", "rollback-netcode", "rust", "webassembly", "webrtc", "wgpu"]
stars: 58
forks: 5
openIssues: 7
closedIssues: 69
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-10-23T23:48:53Z"
lastCommitAt: "2026-12-16T16:46:18Z"
lastReleaseAt: "2026-11-27T22:38:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 43
maintainers: ["portvex", "dependabot[bot]", "Wibuhekeltzy"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1431655425/e08e247c-b359-42bf-ab39-6a2e497d9bf8"
---

# OpenKumite

A 3D fighting game engine in Rust that plays converted game data 1:1, as the original does. It runs natively
(wgpu + winit) and in the browser (WebAssembly), with local two-player and online rollback netplay.

**Start with Game data → Main game.** Choose a game and select your own disc image. OpenKumite
converts the [required game files](#assets) on your device and keeps them for future sessions.
Conversion is built in. The repository contains no game data.

## Games

All eight games and **Cross-fight** are available on Windows, macOS, Linux, Android and the web.
On Android, choose your disc image in **Game data**. The browser build needs WebGPU or WebGL 2, local
storage and enough space for the converted files. Each device keeps its own copy.
