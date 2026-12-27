---
repo: "IanCadle/synth-6k"
name: "synth-6k"
description: "Synth-6K v6.0: Unified 3-tier neural PBR synthesis & texture compression (5 KiB infinite NCA / 126 KiB Blueprint / 523 KiB near-1:1 NTC) — 38 portable Slang kernels (WGSL/SPIR-V/GLSL/HLSL), zero runtime ML deps, MIT licensed."
readmeQualityOk: true
url: "https://github.com/IanCadle/synth-6k"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [39]
topics: ["astc", "bc7", "pbr", "slang", "texture-compression", "webgpu", "neural-textures"]
stars: 109
forks: 9
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-12-26T00:51:36Z"
lastCommitAt: "2026-12-27T18:23:44Z"
lastReleaseAt: "2026-12-27T18:23:51Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 14
maintainers: ["IanCadle"]
openGraphImageUrl: "https://opengraph.githubassets.com/56e34dd83e0a5edee2c3f010fabf15e140d3144ad25f5e84e349b8bde33e11b5/IanCadle/synth-6k"
---

# Synth-6K v6.1.1

**WebGPU / Slang 12-Channel PBR Material Synthesizer & GPU-Native Neural Texture Codec**

> **Video preview ([1080p 60 FPS MP4](https://github.com/IanCadle/synth-6k/releases/download/v6.0.0/synth6k-vs-real-4k-zoom.mp4)):** Side-by-side zoom of 5 CC0 PBR scans (`danger_sign`, `ornate_mosaic`, `tartan_plaid`, `molten_lava`, `chainlink_fence`) comparing the source scan against Synth-6K hardware BC7 outputs (`395 KiB – 1.45 MiB` `.s6k` files). *All standard `presets/ntc/` scores below are measured at **`1024×1024`**; see [True-4K (`4096²`) Evaluation](#true-4k-4096²-evaluation--trade-offs) for `presets/ntc-4k/` and [Head-to-Head Codec Benchmark](#head-to-head-benchmark-synth-6k-vs-avif-vs-ktx2--basis-universal-1024²-post-bc7) for honest wins and losses vs. AVIF and KTX2.*

---

## What Synth-6K Does (and Where It Wins)

Synth-6K packages two distinct GPU-native PBR workflows inside one zero-dependency WebGPU runtime, **41 single-source Slang compute kernels**, and one documented, fuzz-hardened binary `.s6k` container ([`docs/FORMAT.md`](https://github.com/IanCadle/synth-6k/blob/HEAD/docs/FORMAT.md)):
