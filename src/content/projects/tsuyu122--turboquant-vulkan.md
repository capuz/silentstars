---
repo: "tsuyu122/TurboQuant-Vulkan"
name: "TurboQuant-Vulkan"
description: "TurboQuant Vulkan: 3-bit KV cache quantization for llama.cpp using Lloyd-Max Gaussian codebooks. 4.57x compression, Vulkan GPU support (AMD/Intel/NVIDIA). Hobby project."
readmeQualityOk: true
url: "https://github.com/tsuyu122/TurboQuant-Vulkan"
language: "C++"
languages: ["C++", "C"]
languagePcts: [57, 29]
topics: ["amd", "glsl", "gpu", "kv-cache", "llama-cpp", "llm", "machine-learning", "quantization", "turboquant", "vulkan"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2026-04-11T15:47:24Z"
lastCommitAt: "2026-12-24T12:33:28Z"
lastReleaseAt: "2026-12-24T11:44:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 24
maintainers: ["tsuyu122"]
openGraphImageUrl: "https://opengraph.githubassets.com/1005027b0fa3d0ec266429596747396edbad7c08d561f2be5bd71193045c539d/tsuyu122/TurboQuant-Vulkan"
---

# TurboQuant-Vulkan

> **Archived / Deprecated** — This repository is preserved as a historical prototype and is no longer actively developed. It is an experimental prototype, **not** production-validated software.

An early attempt to port Google's **TurboQuant** KV-cache compression work (**Zandieh et al.**, [arXiv:2504.19874](https://arxiv.org/abs/2504.19874), ICLR 2026) to **AMD GPUs via Vulkan/GLSL** in the first days after the paper's release, when there was not yet a good AMD-compatible alternative to CUDA/vLLM implementations.

It was built as a patch on top of [`llama.cpp`](https://github.com/ggml-org/llama.cpp)'s Vulkan backend (tested on an **AMD Radeon RX 6750 XT 12 GB**). The fused QK dot product and PV accumulation operate directly on packed 3-bit and 2-bit quantized KV blocks without materializing intermediate FP16 vectors.

---
