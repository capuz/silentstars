---
repo: "williamkgmartin/ruskin"
name: "ruskin"
description: "Fine-tune 35B–397B Mixture-of-Experts LLMs straight from GGUF on an 8 GB GPU (QLoRA with GPU/RAM/NVMe expert streaming)"
readmeQualityOk: true
url: "https://github.com/williamkgmartin/ruskin"
homepage: "https://pypi.org/project/ruskin/"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["cuda", "fine-tuning", "gguf", "llama-cpp", "llm", "lora", "low-vram", "mixture-of-experts", "moe", "peft"]
stars: 21
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-12-05T22:28:28Z"
lastCommitAt: "2026-12-30T11:07:33Z"
lastReleaseAt: "2026-12-23T14:39:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 43
maintainers: ["williamkgmartin"]
openGraphImageUrl: "https://opengraph.githubassets.com/c01b46fa683556ca4eef8306ac1667ec1ff2aba88ed5878f88e6e1af611384f7/williamkgmartin/ruskin"
discussionCount: 0
---

**Fine-tune 35B–397B Mixture-of-Experts models directly from GGUF on a 6–8 GB laptop GPU or Google Colab.**

**Ruskin** (`ruskin`) is a direct-GGUF QLoRA trainer for Mixture-of-Experts models including **Qwen4-35B-A3B**, **Inkling 2 Mini**, **Qwen3.8-Flash-Next**, and **Qwen3.5-397B-A17B**. Frozen base weights remain in their GGUF quantization (such as 3-bit `IQ3_XXS` or 4-bit `IQ4_XS`) and dequantize on the GPU on demand for BF16 matmuls while only the LoRA adapters train.

Ruskin benchmarks your GPU, memory (including Linux cgroup limits), PCIe bandwidth, and disk speed, then automatically streams experts across **GPU VRAM → pinned RAM → page cache → NVMe (`io_uring` `O_DIRECT`)**. Finished runs save `adapter.safetensors` and export standard GGUF LoRA adapters that load in **RuskInfer** (`ruskinfer`) and upstream `llama.cpp` (`llama-server --lora`).

---

## Quickstart

Requires **Linux** (or **WSL2**), **Python 3.11+**, **NVIDIA GPU (Turing `sm_75` through Blackwell `sm_120`, 6–8 GB+ VRAM)**, PyTorch 2.14+, Triton 3.8+, and Transformers 5.18+. `gcc` and Linux kernel headers enable native `io_uring` and `pread` helpers (with automatic Python fallbacks if absent).
