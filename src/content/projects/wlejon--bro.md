---
repo: "wlejon/bro"
name: "bro"
description: "Native desktop app & game runtime in HTML/CSS/JS with 3D, physics, audio, and on-device AI."
readmeQualityOk: true
url: "https://github.com/wlejon/bro"
homepage: "https://wlejon.github.io/bro/"
language: "C++"
languages: ["C++", "JavaScript"]
languagePcts: [70, 28]
topics: ["css", "game-engine", "html", "3d-engine", "on-device-ai", "physics-engine", "smt-solver", "vulkan", "bro", "cpp20"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-04-01T03:43:59Z"
lastCommitAt: "2026-12-27T12:45:55Z"
lastReleaseAt: "2026-12-26T08:31:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 56
maintainers: ["wlejon"]
openGraphImageUrl: "https://opengraph.githubassets.com/605e7cc4ae7f178392af225296d8a916fca1a604841c79eaa667e32b35832cea/wlejon/bro"
fundingLinks: ["GITHUB:https://github.com/wlejon"]
---

# Bro

Native app, 3D, audio, and local GPU AI runtime for **HTML, CSS, and JavaScript**. Built on a custom HTML/CSS layout engine (tracked live against Chromium on [broparity](https://wlejon.github.io/broparity/)), its own GPU 2D renderer, Vulkan 1.3 ray-traced 3D, Box3D physics, real-time HRTF spatial audio, and an in-process JS JIT/AOT compiler. Windows, Mac, and Linux.

**this is pre-alpha**, built daily with coding agents, and built for coding agents.

## What's in the runtime

Three core pillars in one native C++20 runtime:

- **HTML/CSS/JS app layer** with Chromium-grade layout parity ([broparity](https://wlejon.github.io/broparity/)).
- **Real-time 3D, physics, and audio engine:** Vulkan 1.3 ray-traced GI, procedural geometry & `.bk` GPU kernels, Box3D rigid bodies, and lock-free HRTF spatial audio & synthesis.
- **On-device GPU AI:** local text, vision, diffusion, 3D splats, speech, and music inference callable directly from JS.

## Getting started

The fastest way to try `bro` is the automated **nightly bundle** (one download with the native runtime, bundled `workshop/` apps, starter templates, offline API `docs/`, and `AGENTS.md`):
