---
repo: "Heman10x-NGU/llama.blood"
name: "llama.blood"
description: "llama.cpp, rebuilt in Blood — Apple Metal & NVIDIA CUDA, up to 3.92x faster shared-prefix agents, 685 KB zero-network CLI, OpenAI & Anthropic APIs"
readmeQualityOk: true
url: "https://github.com/Heman10x-NGU/llama.blood"
homepage: "https://heman10x-ngu.github.io/llama.blood/"
language: "Python"
languages: ["Python", "Cuda"]
languagePcts: [44, 29]
topics: ["apple-silicon", "blood-lang", "gguf", "inference", "llama-cpp", "llm", "metal", "anthropic", "claude-code", "cuda"]
stars: 256
forks: 28
openIssues: 9
closedIssues: 7
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2026-12-25T12:11:51Z"
lastCommitAt: "2026-12-28T14:31:10Z"
lastReleaseAt: "2026-12-26T17:44:43Z"
status: "newborn"
tags: ["solo_builder", "funded"]
healthScore: 81
undervaluedScore: 28
maintainers: ["Heman10x-NGU", "jDavidnet", "m0vs7n3"]
openGraphImageUrl: "https://opengraph.githubassets.com/f86fac5de77a55ff47f9f2f06ec82e6bffac3859084febfcb04db0203daddac3/Heman10x-NGU/llama.blood"
fundingLinks: ["GITHUB:https://github.com/Heman10x-NGU"]
---

# llama.blood

**LLM inference written from scratch in [Blood `0.0.25`](https://github.com/anomalyco/blood), on Apple Metal and NVIDIA CUDA**

Reads GGUF files and raw Inkling 2 Mini checkpoints · A CLI with no network code · An OpenAI and Anthropic API server · Up to **64 agents** on one shared prompt ([Inkling 2 Mini benchmarks](#inkling-2-mini-on-cuda))

  PRs welcome for <b>Windows</b>, <b>Vulkan</b>, <b>Gemma</b>, and <b>bigger Macs (M1–M5 Pro/Max/Ultra)</b>.

---

**`llama.blood`** is an LLM inference engine written in [Blood `0.0.25`](https://github.com/anomalyco/blood), with its own Metal and CUDA/PTX kernels (zero Python, zero PyTorch). It runs **Llama 3.2, Llama 3.1 8B, Qwen3, and Mistral Nemo 12B** from unmodified GGUFs on Apple Metal and NVIDIA CUDA (up to 16 shared-prefix agents), and **[Inkling 2 Mini](#inkling-2-mini-on-cuda) (26.4B Looped MoE, 128 experts, 163,840 context)** directly from original Hugging Face NVFP4/MXFP8 weights on NVIDIA RTX PRO 6000 Blackwell and H100 (up to **64 concurrent agents**, **`6,722 tok/s`** peak engine, **`3,640 tok/s`** over HTTP on a 32K repo, **`584 tok/s`** single-stream on H100).
