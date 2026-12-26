---
repo: "V3sr/chonk.cpp"
name: "chonk.cpp"
description: "Single-GPU NVIDIA CUDA (+ Vulkan) sparse MoE inference engine for standard GGUFs (Hy4.1-flash 220B, NemoChonk-95B, GLM-5.4 754B, Qwen4-35B) with prebuilt Windows & Linux binaries."
readmeQualityOk: true
url: "https://github.com/V3sr/chonk.cpp"
homepage: "https://huggingface.co/collections/V3sr/chonkcpp-verified-single-gpu-moe-packs-6b2c3c4862fe30a887bae8be"
language: "Python"
languages: ["Python"]
languagePcts: [64]
topics: ["cuda", "gguf", "hy4-flash", "llama-cpp", "local-llm", "moe", "rtx-3090", "rtx-5090", "speculative-decoding", "vulkan"]
stars: 376
forks: 32
openIssues: 4
closedIssues: 5
watchers: 2
contributors: 6
recentReleases: 10
createdAt: "2026-12-18T10:16:36Z"
lastCommitAt: "2026-12-26T20:36:06Z"
lastReleaseAt: "2026-12-25T00:01:46Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 91
undervaluedScore: 28
maintainers: ["V3sr", "lesterppo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1501868908/9b88865a-6c10-4f02-afab-dd9521537059"
fundingLinks: ["GITHUB:https://github.com/V3sr"]
discussionCount: 2
---

chonk.cpp runs sparse MoE models on a single GPU. It keeps frequently used experts in VRAM and loads the rest from system RAM or NVMe.

The chart shows **v2.4.1** cold decode. The installers below download **v2.4.2**. Ling-3.3-flash and `--engine` require a [source build](#source-builds) until v2.5.0 binaries publish.

[Quickstart](#quickstart) | [Models](#supported-models) | [What's New](#whats-new-in-v242) | [GPUs & Speed](#gpus--speed) | [Serving](#multi-user-serving--live-race) | [Quality](#quality--fidelity) | [Benchmarks](https://github.com/V3sr/chonk.cpp/blob/HEAD/docs/BENCHMARKS.md) | [Clients](https://github.com/V3sr/chonk.cpp/blob/HEAD/docs/CLIENTS.md) | [](https://colab.research.google.com/github/V3sr/chonk.cpp/blob/main/release_bundle/colab_g4_nemochonk_nano.ipynb)

## Quickstart

The [v2.4.2 binaries](https://github.com/V3sr/chonk.cpp/releases/tag/v2.4.2) need 64-bit Python 3.10+ and an x86-64 CPU with AVX2, FMA, F16C and BMI2.
