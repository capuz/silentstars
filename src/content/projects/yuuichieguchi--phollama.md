---
repo: "yuuichieguchi/Phollama"
name: "Phollama"
description: "A standalone, single-binary C++20 local LLM runtime and OpenAI/Ollama-compatible server that unifies Native PHOTON Engine and Statically Linked llama.cpp Engine"
readmeQualityOk: true
url: "https://github.com/yuuichieguchi/Phollama"
language: "C++"
languages: ["C++"]
languagePcts: [99]
topics: ["llama-cpp", "llm", "lmstudio", "localllm", "ollama", "photon"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-06T16:15:26Z"
lastCommitAt: "2026-12-10T18:44:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["yuuichieguchi"]
openGraphImageUrl: "https://opengraph.githubassets.com/47a512b19537b908b5e2a09cc6d1544a21f9ab151a1d0b5bdcb5549031906053/yuuichieguchi/Phollama"
---

# Phollama

**Phollama** (`./build/Phollama`) is a standalone, single-binary C++20 local LLM runtime built for maximum throughput and minimal cold-start latency on Apple Silicon unified memory, combining:

1. **Statically Linked `llama.cpp` Engine** for `.gguf`, **HuggingFace SafeTensors directories**, and **Ollama manifests** (`nvfp4` / `mxfp8` / GGUF) with **Weight-Stationary (Layer-Major) Single-Pass Prefill**, **Persistent Disk Radix KV Cache**, **macOS Direct-I/O Expert Streaming + Zero-Copy Metal Staging**, **Native Embedded Metal MLX Kernels (`MLX_NVFP4` / `MLX_MXFP8`)**, **Quantized KV Cache + FlashAttention**, **Adaptive Speculative Decoding**, and **Apple Silicon P-Core Auto-Scheduling**.
2. **Native PHOTON Engine** ([arXiv:2512.20687v2](https://arxiv.org/html/2512.20687v2)) for hierarchical `.phuf` / `.photon` models (`RecGen` & `HierGen`, accelerated via Apple `Accelerate` AMX/BLAS + ARM NEON).

Everything—including Metal shaders, `llama.cpp`, and `Accelerate` kernels—is statically compiled into a single native binary with zero Python or runtime dependencies.
