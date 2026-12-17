---
repo: "einfachllm/tortoise"
name: "tortoise"
description: "Fast from-scratch Rust + Blackwell CUDA inference engine for Qwen4-35B-A3B & Qwen3.8-Flash-Next NVFP4 on NVIDIA   │ DGX Spark & Blackwell GPUs"
readmeQualityOk: true
url: "https://github.com/einfachllm/tortoise"
language: "Rust"
languages: ["Rust", "Cuda"]
languagePcts: [62, 32]
topics: ["blackwell", "continuous-batching", "cuda", "dgx-spark", "gb10", "llm-inference", "nvfp4", "openai-responses-api", "qwen4", "rust"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-10T12:29:33Z"
lastCommitAt: "2026-12-17T22:58:41Z"
lastReleaseAt: "2026-12-14T10:21:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 62
maintainers: ["olekslev", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1491274959/5aef3fcc-66c5-4751-99e4-44806c41fb5a"
---

---

**Tortoise** is a fast, private Rust + Blackwell CUDA inference engine for local AI coding assistants and multi-agent workflows. Built for **NVIDIA Blackwell GPUs** (tested on **DGX Spark / GB10 `sm_121`**, with prebuilt **Linux `x86_64` `sm_120`** binaries; **Linux & WSL2 only**, no native Windows binary), it serves NVFP4 and MXFP4 chat/coding models (`Qwen4-35B-A3B`, `Qwen3.8-Flash-Next`, and **Mistral 5 / `NemoChonk-Nano-95B`**) with built-in speculative decoding over an OpenAI-compatible API (`/v1/chat/completions`, `/v1/responses`, `/v1/completions`), as well as **NVIDIA Nemotron 3.5 Decision 8B** over `/v1/systemone` and `/v1/decisions`.
