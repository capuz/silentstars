---
repo: "Mechres/ocak"
name: "ocak"
description: "LLM inference engine and OpenAI/Anthropic-compatible server written from scratch in Rust, with its own Vulkan compute kernels (optional HIP backend). Runs GGUF models - Inkling 2 Mini, Qwen3.5/3.8/4 hybrids, LFM, 29B MoE - on consumer GPUs with speculative decoding and long contexts."
readmeQualityOk: true
url: "https://github.com/Mechres/ocak"
homepage: "https://ocak.mechres.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["amd", "anthropic-api", "gguf", "glsl", "gpu-compute", "inference-engine", "llm", "llm-inference", "llm-server", "local-llm"]
stars: 143
forks: 16
openIssues: 4
closedIssues: 5
watchers: 4
contributors: 9
recentReleases: 10
createdAt: "2026-11-26T15:25:24Z"
lastCommitAt: "2026-12-28T14:39:20Z"
lastReleaseAt: "2026-12-08T03:46:19Z"
status: "newborn"
tags: ["funded", "release_machine"]
healthScore: 91
undervaluedScore: 33
maintainers: ["Mechres", "sonjek", "xanderxfz"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd385b1ab4040c4f6fcdf7e700e959d8337e5f3972e4fd16f1141178185356c4/Mechres/ocak"
fundingLinks: ["GITHUB:https://github.com/Mechres"]
discussionCount: 2
---

# Ocak

**Ocak** (Turkish: *hearth, forge*) is an LLM inference engine and API server written from
scratch in Rust. It runs GGUF models on the GPU through its own **Vulkan compute** kernels — no
CUDA, ROCm or llama.cpp needed to build or run — with an optional **HIP** backend and an x86-64
CPU fallback. It serves OpenAI- and Anthropic-compatible APIs, so tools like the OpenAI SDKs,
Open WebUI or Claude Code can use local models directly.

It runs on ordinary graphics cards from AMD, NVIDIA and Intel, on Linux and Windows: tested on AMD RDNA2,
RDNA3 and RDNA4 (RX 6700 XT, 6900 XT, 7600 XT, 9060 XT), NVIDIA (GTX 750 Ti, RTX 3080 Ti, RTX 5060) and
Intel Iris Xe. It runs models from 0.6B to 95B parameters, including Mixture-of-Experts models larger than
the card's VRAM.

## Demo

*`Qwen4-35B-A3B` (`UD-IQ4_XS`, 29.8 GiB) running live in Ocak's built-in Web UI on a 12 GB RX 6700 XT (~71 tok/s with lossless native MTP, Markdown tables, offline MathML LaTeX, and live GPU telemetry):*

https://github.com/user-attachments/assets/a656eda9-a26e-41b3-9249-a7a4ffdd46f0
