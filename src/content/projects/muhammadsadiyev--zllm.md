---
repo: "MuhammadSadiyev/zllm"
name: "zllm"
description: "Fast local LLM inference & SSD document memory in C"
readmeQualityOk: true
url: "https://github.com/MuhammadSadiyev/zllm"
language: "C"
languages: ["C", "Python"]
languagePcts: [48, 47]
topics: ["avx-512", "cpu", "inference", "kv-cache", "llm", "local-ai", "rag", "zstd", "gpu"]
stars: 43
forks: 6
openIssues: 4
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 6
createdAt: "2026-12-26T01:58:31Z"
lastCommitAt: "2026-12-28T16:13:58Z"
lastReleaseAt: "2026-12-28T08:31:08Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 74
undervaluedScore: 30
maintainers: ["MuhammadSadiyev"]
openGraphImageUrl: "https://opengraph.githubassets.com/b92aaba66ecfbf9970fdc2f8e3f36036fd66a3c0c2f802f4c7d8cb6e8a155cf9/MuhammadSadiyev/zllm"
discussionCount: 0
---

# zLLM (`zCore v0.2`)

Pure ISO C11 CUDA inference engine built around **ZBP4-Aff** elastic bit-planes and lossless single-model **A4/F2** self-speculative decoding.

> Previous `v0.9` release (`bp3+H128`, SSD `KVR2`, Python RAG) is preserved on the [`v0.9-legacy`](https://github.com/MuhammadSadiyev/zllm/tree/v0.9-legacy) branch/tag.

## Benchmarks (`RTX 4050 6 GB` Laptop GPU)

Measured sequentially on **NVIDIA GeForce RTX 4050 Laptop GPU (`sm_89`, `6,140 MiB` VRAM)** vs **`llama.cpp b13717 Q4_K_M (-ngl 99)`**. All `zCore` models are converted directly from Hugging Face `safetensors` with **0 QAT and 0 GPTQ**.
