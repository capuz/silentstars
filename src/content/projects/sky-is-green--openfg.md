---
repo: "sky-is-green/openfg"
name: "openfg"
description: "MIT-licensed Vulkan frame generation for Linux: FidelityFX optical flow, 2x/3x/4x insertion, static-UI HUD mask, measured on RDNA3."
readmeQualityOk: true
url: "https://github.com/sky-is-green/openfg"
homepage: "https://github.com/sky-is-green/openfg/blob/main/docs/OPENFG-WHITEPAPER.md"
language: "Python"
languages: ["Python", "C++", "C"]
languagePcts: [42, 36, 20]
topics: ["amd", "compute-shaders", "fidelityfx", "frame-generation", "frame-interpolation", "gaming", "graphics", "hud", "linux", "linux-gaming"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-10-30T07:07:26Z"
lastCommitAt: "2026-12-29T22:49:59Z"
lastReleaseAt: "2026-10-31T07:34:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 59
maintainers: ["sky-is-green", "CatPieLeaf"]
openGraphImageUrl: "https://opengraph.githubassets.com/04cc3798de22e7fa37aed07e166dda550f04198020260aef6120e4bb7c8783cd/sky-is-green/openfg"
---

OpenFG is open frame generation for Linux: an implicit Vulkan layer that
inserts 2x, 3x or 4x interpolated frames into any Vulkan application — games,
emulators and Vulkan video players — without modifying the app.

The default backend is AMD's MIT-licensed FidelityFX Optical Flow, with an
automatic fallback to OpenFG's original optical-flow pipeline. A static-UI
mask keeps HUD text sharp on generated frames.

> The vendored FidelityFX shaders and their notices are under
> `src/openfg/shaders/ffx/`; see [THIRD_PARTY.md](https://github.com/sky-is-green/openfg/blob/HEAD/THIRD_PARTY.md).
