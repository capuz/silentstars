---
repo: "eugenehp/threers"
name: "threers"
description: "Drop-in three.js replacement in Rust: one core renders natively, headless and in the browser on WebGPU or WebGL2. THREE.* API, path tracing, Gaussian splats, physics, OpenSCAD/CAD and pure-Rust video codecs."
readmeQualityOk: true
url: "https://github.com/eugenehp/threers"
homepage: "https://threers.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["3d", "bvh", "csg", "graphics", "rust", "three-js", "wasm", "webassembly", "webgpu", "wgpu"]
stars: 56
forks: 7
openIssues: 0
closedIssues: 13
watchers: 2
contributors: 1
recentReleases: 5
createdAt: "2026-07-16T10:47:56Z"
lastCommitAt: "2026-12-22T12:56:52Z"
lastReleaseAt: "2026-11-01T17:25:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 43
maintainers: ["eugenehp"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3808b00ddf6a6a7f0063168842f9738144ee77943963bd73fa2dff17055f694/eugenehp/threers"
discussionCount: 1
---

# threers

A drop-in **three.js replacement** for Rust and the browser, on
[wgpu](https://github.com/gfx-rs/wgpu). One Rust core runs natively, headless,
and as WebAssembly on WebGPU or WebGL2. A JavaScript shim exposes the `THREE.*`
API, so existing three.js code runs with an import change.

· **0.1.8** · [Changelog](https://github.com/eugenehp/threers/blob/HEAD/CHANGELOG.md) · MIT AND Apache-2.0

**[Live demos](https://threers.dev/examples/)** ·
[Quick start](#quick-start) ·
[What's in it](#whats-in-it) ·
[Anti-aliasing](#anti-aliasing) ·
[Crates and features](#crates-and-features) ·
[Examples](#examples) ·
[Documentation](#documentation)

## Quick start

### Rust

`cargo add threers`, then render a frame to a PNG with no window:
