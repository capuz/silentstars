---
repo: "hyukudan/strix-halo-engine-lab"
name: "strix-halo-engine-lab"
description: "C++ inference on AMD Strix Halo (one node or USB4 pair) and NVIDIA RTX PRO 6000. Engines for Qwen3.8-Flash-Next, Qwen3.8-27B, DeepSeek V4.1 Flash, GLM-5.3 Flash, Hy4-flash, MiniMax M3.1 Flash, MiniMax H3, MiniMax-H3-Image and Nemotron 3.5 Bolt E4B."
readmeQualityOk: true
url: "https://github.com/hyukudan/strix-halo-engine-lab"
language: "C++"
languages: ["C++"]
languagePcts: [65]
topics: ["amd", "gfx1151", "gguf", "hip", "llm-inference", "mixture-of-experts", "mtp", "rocm", "speculative-decoding", "strix-halo"]
stars: 58
forks: 12
openIssues: 2
closedIssues: 9
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-09-29T08:05:32Z"
lastCommitAt: "2026-12-15T15:04:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 36
maintainers: ["hyukudan", "derekwheel"]
openGraphImageUrl: "https://opengraph.githubassets.com/0efbff9b84c60d94fd874b82bf276e7b6af724ea055516cb00e7f37fe8c2750b/hyukudan/strix-halo-engine-lab"
---

# Strix Halo engine lab

[English](https://github.com/hyukudan/strix-halo-engine-lab/blob/HEAD/README.md) · [Español](https://github.com/hyukudan/strix-halo-engine-lab/blob/HEAD/README.es.md)

Strix runs local inference on AMD Strix Halo, from a single machine to a USB4 pair.
It supports CLI generation, OpenAI-compatible HTTP serving and CUDA for selected models.

[Models](#models) · [Quick start](#quick-start) · [HTTP](#http-server) ·
[Performance](#results) · [Documentation](#documentation)

## What you can run

### Hardware

- **AMD Strix Halo** (`gfx1151`), Linux and ROCm/HIP. The measurements below use Ryzen AI Max+ 395
  with Radeon 8060S and 128 GiB per node. A USB4 pair can split a model or run separate replicas.
- **NVIDIA RTX** with CUDA on selected routes, including RTX PRO 6000 (96 GB).
  Check the [discrete GPU guide](https://github.com/hyukudan/strix-halo-engine-lab/blob/HEAD/docs/discrete-gpu.md) for backend and asset requirements.
- **Metal** is compile-only at the reference stage. Check the [support matrix](https://github.com/hyukudan/strix-halo-engine-lab/blob/HEAD/docs/support-matrix.md)
  for route availability, validation and packaging.
