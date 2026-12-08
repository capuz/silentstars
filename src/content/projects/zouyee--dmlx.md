---
repo: "zouyee/dmlx"
name: "dmlx"
description: "Big models. Small Macs. Zero excuses."
readmeQualityOk: true
url: "https://github.com/zouyee/dmlx"
language: "Zig"
languages: ["Zig"]
languagePcts: [62]
topics: ["apple", "apple-silicon", "inference-engine", "llm", "llms", "mlx"]
stars: 63
forks: 4
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 3
recentReleases: 7
createdAt: "2026-04-28T06:38:23Z"
lastCommitAt: "2026-12-08T13:37:08Z"
lastReleaseAt: "2026-12-08T01:24:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 44
maintainers: ["zouyee"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b7b7226b4d38062274ab617151ee94cc1efc6a1284e47fc43596371361b4dbd/zouyee/dmlx"
---

# dmlx

**Agent-grade local inference on Apple Silicon.**

A Zig inference runtime for Apple Silicon, built for model-specific speculative decoding and memory-bounded local execution.

`dmlx` runs local language models through a Zig-controlled serving and inference stack backed by Apple MLX, custom Metal kernels, and a separate native path for SSD-streamed MoE models.

Its three flagship paths are:

- **Qwen4-35B-A3B-4bit + DFlash2 + ANE** *(v0.0.11)* — 40-layer hybrid GDN / FullAttn+QSA / 256-expert top-8 MoE with 11.5 GB PLE tables streamed off-GPU via 12-thread CPU `pread` (7.59–8.55 GB peak RSS), native Metal verify + fused single-CB DFlash2 speculative decoding (**159.13 tok/s** GMean), and 3-engine resident ANE + QSA long-context prefill (**1,165.94 tok/s** 2K / 1.95 s · **1,207.02 tok/s** 8K / 7.57 s, +38.6% over baseline).
