---
repo: "scientist42-lab/rooflab"
name: "rooflab"
description: "Hardware-roofline, telemetry, spill-audit, and A/B benchmarking CLI for GPU/CPU workloads (deepest stack for LLM/VLM/OCR inference across llama.cpp, vLLM, SGLang, Ollama, MLX, CUDA, ROCm, Vulkan, Metal) + optional 0-spill llama.cpp kernels."
readmeQualityOk: true
url: "https://github.com/scientist42-lab/rooflab"
homepage: "https://scientist42-lab.github.io/rooflab/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["benchmark", "cuda", "llama-cpp", "llm", "ocr", "ollama", "performance", "python", "roofline", "sglang"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-11-26T09:05:10Z"
lastCommitAt: "2026-12-27T16:40:10Z"
lastReleaseAt: "2026-12-27T11:26:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 79
undervaluedScore: 55
maintainers: ["scientist42-lab"]
openGraphImageUrl: "https://opengraph.githubassets.com/07a76136613c2810a9cb29359b58ff63e5ea599583653b8d70fb06473e5f9336/scientist42-lab/rooflab"
fundingLinks: ["KO_FI:https://ko-fi.com/scientist42"]
discussionCount: 2
---

# rooflab

Find out in 5 seconds if your GPU is leaving 20-50% of its local LLM inference speed on the table (NVIDIA P2 clock clamps, PCIe downgrades, host swap, AMD TTM caps, Apple wired memory limits), and measure exact hardware rooflines, `J/tok` energy, and counterbalanced A/B speedups with zero third-party dependencies.

```bash
# Try immediately with zero install (Python 3.10+, Linux / macOS / Windows)
uvx rooflab doctor
uvx rooflab fit --profile auto

# Or install permanently from PyPI (0 dependencies)
pip install rooflab
```

Works across `llama.cpp`, `vLLM`, `SGLang`, `Ollama`, `MLX`, and any OpenAI-compatible HTTP server on NVIDIA CUDA, AMD ROCm / Vulkan (including Strix Halo UMA), Apple Silicon (Metal / MLX), and x86/ARM CPUs, paired with an optional 0-spill CUDA kernel patchset for `llama.cpp`. The core tooling (`doctor`, `probe`, `cuda-bench layer-probe`, `sass-audit`, `stats ab`, `card`, `ledger`) also works for general GPU/CPU performance workloads and keeps disproven ideas documented next to the wins.
