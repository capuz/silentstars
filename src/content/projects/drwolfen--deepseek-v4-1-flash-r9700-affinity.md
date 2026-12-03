---
repo: "drwolfen/deepseek-v4.1-flash-r9700-affinity"
name: "deepseek-v4.1-flash-r9700-affinity"
description: "DeepSeek-V4.1-Flash on dual AMD R9700 (gfx1201, ROCm 10.1): v6.0.0 19-crate Rust host engine + HIP C ABI, 4,435 strided pp2, Elastic VRAM, 13.2x aff-quantize"
readmeQualityOk: true
url: "https://github.com/drwolfen/deepseek-v4.1-flash-r9700-affinity"
homepage: "https://github.com/drwolfen/deepseek-v4.1-flash-r9700-affinity/releases/tag/v5.13.0"
language: "HIP"
languages: ["HIP", "Rust"]
languagePcts: [47, 34]
topics: ["amd", "avx", "deepseek", "gfx1201", "hip", "llm-inference", "moe", "rdna4", "rocm", "speculative-decoding"]
stars: 7
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-10-17T14:58:48Z"
lastCommitAt: "2026-12-03T02:55:50Z"
lastReleaseAt: "2026-11-16T21:21:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 52
maintainers: ["drwolfen"]
openGraphImageUrl: "https://opengraph.githubassets.com/efe027e726d964d4fab9e5c065357a821aa1b819ad0b6658571cc60beff31e6a/drwolfen/deepseek-v4.1-flash-r9700-affinity"
---

# deepseek-v4.1-flash-r9700-affinity

A production setup for serving **DeepSeek-V4.1-Flash** (uncensored / abliterated `MoonMath-1017` build) on **dual AMD Radeon AI PRO R9700 GPUs** (`gfx1201`, RDNA 4, Wave32, TP=2), built on a **19-crate Rust host engine** paired with custom RDNA 4 HIP kernels (`aff_gpu_capi` C ABI) derived from a tuned fork of [affinity](https://codeberg.org/StillDeadcode/affinity) and a locally quantized 2.875-bpw `.aff` model container.

This repository captures the full stack: 19-crate Rust host engine & CLI suite, RDNA 4 HIP kernels behind a clean C ABI, `Dockerfile` (`ROCm 10.1.0-full` + Rust `1.99.0`), systemd/Docker deployment manifests, quantization recipes, unit/kernel regressions, and paired benchmarks measured on dual R9700 hardware.

> **Hardware scope:** Every benchmark and profile below was measured on a two-card **Radeon AI PRO R9700** (`2 × 32 GiB`, TP=2) system. Upstream supports single-card execution, which was not benchmarked here.

---
