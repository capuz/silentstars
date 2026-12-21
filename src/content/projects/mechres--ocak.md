---
repo: "Mechres/ocak"
name: "ocak"
description: "LLM inference engine and OpenAI/Anthropic-compatible server written from scratch in Rust, with its own Vulkan compute kernels (optional HIP backend). Runs GGUF models - Inkling 2 Mini, Qwen3.5/3.8/4 hybrids, LFM, 29B MoE - on consumer AMD GPUs with speculative decoding and long contexts."
readmeQualityOk: true
url: "https://github.com/Mechres/ocak"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["amd", "anthropic-api", "gguf", "glsl", "gpu-compute", "inference-engine", "llm", "llm-inference", "llm-server", "local-llm"]
stars: 115
forks: 8
openIssues: 5
closedIssues: 3
watchers: 4
contributors: 4
recentReleases: 10
createdAt: "2026-11-26T15:25:24Z"
lastCommitAt: "2026-12-21T11:01:49Z"
lastReleaseAt: "2026-12-08T03:46:19Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 81
undervaluedScore: 30
maintainers: ["Mechres", "zhou4886"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d61964875c695b4aecd89072c239c557b62503e4b43cddadf8fb2ebea7be983/Mechres/ocak"
fundingLinks: ["GITHUB:https://github.com/Mechres"]
---

# Ocak

**Ocak** (Turkish: *hearth, forge*) is an LLM inference engine and API server written from
scratch in Rust. It runs GGUF models on the GPU through its own **Vulkan compute** kernels — no
CUDA, ROCm or llama.cpp needed to build or run — with an optional **HIP** backend and an x86-64
CPU fallback. It serves OpenAI- and Anthropic-compatible APIs, so tools like the OpenAI SDKs,
Open WebUI or Claude Code can use local models directly.

It is developed on, and tuned for, a consumer AMD desktop (Ryzen 5 5600, Radeon RX 6700 XT
12 GB, Linux / Mesa RADV), and has also been verified on AMD RDNA3 (RX 7600 XT 16 GB) and
NVIDIA (RTX 3080 Ti, RTX 5060) on Windows 11. It runs models from 1.7B to 95B parameters, including
Mixture-of-Experts models larger than the card's VRAM.

## Demo

*`Qwen4-35B-A3B` (`UD-IQ4_XS`, 29.8 GiB) running live in Ocak's built-in Web UI on a 12 GB RX 6700 XT (~71 tok/s with lossless native MTP, Markdown tables, offline MathML LaTeX, and live GPU telemetry):*

https://github.com/user-attachments/assets/a656eda9-a26e-41b3-9249-a7a4ffdd46f0
