---
repo: "rokuz/lvk-metal"
name: "lvk-metal"
description: "A thin, bindless-first Metal 4 graphics wrapper built on metal-cpp and designed as an addon to LightweightVK."
readmeQualityOk: true
url: "https://github.com/rokuz/lvk-metal"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [71, 26]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-25T15:56:41Z"
lastCommitAt: "2026-12-20T10:45:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 17
maintainers: ["rokuz"]
openGraphImageUrl: "https://opengraph.githubassets.com/ddd04c4d2dde21ad76130ce0fcc86af5627eff24e353c18f77bfdb10db90c335/rokuz/lvk-metal"
---

# lvk-metal

A thin, bindless-first **Metal 4** graphics wrapper built on [`metal-cpp`](https://developer.apple.com/metal/cpp/) and designed as an addon to [LightweightVK](https://github.com/corporateshark/lightweightvk) (lvk).

## Why

`lvk-metal` is **not** a full LVK backend, and it intentionally does not emulate Vulkan on top of Metal — for that, use [MoltenVK](https://github.com/KhronosGroup/MoltenVK) or [KosmicKrisp](https://docs.mesa3d.org/drivers/kosmickrisp.html).

The goal is a Metal API that is as comfortable as LVK's Vulkan API and stays close to LVK in shape, so the same rendering code can stay cross-platform. That parity takes deliberate effort: Metal 4 has moved much closer to Vulkan, but not in every aspect — and where Metal offers unique functionality, this wrapper keeps it available rather than hiding it behind a lowest-common-denominator layer.

SPIR-V is unsupported by design: use MSL for the few Metal-specific cases and [Slang](https://shader-slang.org/) (the preferred path) for the majority of shaders.
