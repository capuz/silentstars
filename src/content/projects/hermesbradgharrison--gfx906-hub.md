---
repo: "hermesbradgharrison/gfx906-hub"
name: "gfx906-hub"
description: "MI50 (gfx906 / Vega 20) community build hub — tracked forks, live status, P2P guide."
readmeQualityOk: true
url: "https://github.com/hermesbradgharrison/gfx906-hub"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [62, 38]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-15T21:52:12Z"
lastCommitAt: "2026-12-17T10:24:32Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 41
maintainers: ["hermesbradgharrison", "rayakame"]
openGraphImageUrl: "https://opengraph.githubassets.com/32956b1fea5b4fb728d392537a531a0ba1b6a96df3bc40d59f5169dfd525a97f/hermesbradgharrison/gfx906-hub"
---

# MI50 / gfx906 Hub

Community hub for LLM serving on AMD **MI50 (gfx906 — Vega 20)**: what's moving in the
tracked forks, and the standing setup notes.

> Status rows below are **auto-updated nightly**.

## Tracked repos

### vllm

| repo | focus | updated | head | version |
|---|---|---|---|---|
| [KIntegrated/vllm-gfx906-mobydick](https://github.com/KIntegrated/vllm-gfx906-mobydick) | newest vLLM base (v0.31 line) — current release gfx906/v0.31.0-final | 2026-12-12 | `72293803` | gfx906/v0.31.0-final |
| [ttdxq/gfx906-vllm](https://github.com/ttdxq/gfx906-vllm) | open kernel-source fork (GDN decode stack) + RCCL gfx906 builds | 2026-12-11 | `2d34adc8` | [rocm10.2-12/11](https://github.com/ttdxq/gfx906-vllm/releases/tag/rocm10.2-12/11) |
| [bradgharrison/mi50-vllm](https://github.com/bradgharrison/mi50-vllm) | disaggregated serving + W4A8/W8A8 GPTQ GS128 kernels | 2026-12-04 | `c0b7a191` | v2.1.0 |
| [0c33/mi50-vllm-lab](https://github.com/0c33/mi50-vllm-lab) | 27B on 2× MI50 — gfx906_skinny 4-bit kernels (lab / experiments) | 2026-10-26 | `eb3b1728` | — |
