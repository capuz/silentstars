---
repo: "aktor-lab/cuda-xray"
name: "cuda-xray"
description: "CUDA kernel X-ray for NVIDIA Ampere, Ada & Blackwell — SASS/PTX analysis, CUPTI/nsys profiling, drift-gated ABBA bench, and agent skill for LLM inference optimization"
readmeQualityOk: true
url: "https://github.com/aktor-lab/cuda-xray"
homepage: "https://aktorlab.com"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent-skills", "ai-agents", "cuda", "cuda-kernels", "cupti", "gpu-profiling", "inference-optimization", "llm-inference", "nvfp4", "nvidia"]
stars: 29
forks: 3
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-13T23:13:37Z"
lastCommitAt: "2026-12-29T10:23:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 45
maintainers: ["Maxrio9", "zacharyblasczyk"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1495588671/49182a7d-6c56-477a-b8b7-fc6f323ba8f7"
---

# CUDA X-Ray (`cuda-xray`)

**Make local AI, inference engines, and CUDA GPU code run faster on NVIDIA Ampere, Ada Lovelace, and Blackwell GPUs.**

Point `cuda-xray` (or your coding agent via the bundled [`skills/cuda-xray`](https://github.com/aktor-lab/cuda-xray/blob/HEAD/skills/cuda-xray/SKILL.md) skill) at **`llama.cpp`**, **`vLLM`**, **`SGLang`**, **`PyTorch`**, **`Triton`**, multi-host **RoCEv2 / NCCL / `ibverbs`** workloads, or custom CUDA kernels. It checks GPU contention and reservation hooks, probes RDMA fabrics and fits communication rooflines, attributes multi-rank overlap/stragglers under a fail-closed clock-sync gate, orchestrates multi-host fleets with cross-site physics guardrails, checks `sm_120` (`x86_64`) <-> `sm_121` (`aarch64` GB10) portability offline, profiles real bottlenecks, maps hotspots back to `.cu`/`.cubin`/`.ptx` source, enforces differential correctness before timing, picks winning variants with cold-L2 ABBA stats, and verifies real end-to-end speedups on served engines.
