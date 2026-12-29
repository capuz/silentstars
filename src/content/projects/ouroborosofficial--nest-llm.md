---
repo: "ouroborosofficial/Nest-LLM"
name: "Nest-LLM"
description: "Nest-LLM: Customized Blackwell local LLM inference engine (fork of Basalt) with NVFP-Dual, Zipf3-EXL3 & hardware-matched 16 GB GPU recipes"
readmeQualityOk: true
url: "https://github.com/ouroborosofficial/Nest-LLM"
language: "C++"
languages: ["C++"]
languagePcts: [58]
topics: ["blackwell", "cuda", "exl3", "inference", "llm", "local-llm", "nvfp4", "quantization", "rtx-5080", "speculative-decoding"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 778
recentReleases: 0
createdAt: "2026-12-28T13:28:12Z"
lastCommitAt: "2026-12-29T11:29:10Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 48
maintainers: ["jayrodge", "florian862-art", "JacobME-oss"]
openGraphImageUrl: "https://opengraph.githubassets.com/f56ebfd46e5f8b9ba1e3611bdd90b8f4a58620cef96b75078bfd6cf2ab0a2c26/ouroborosofficial/Nest-LLM"
---

> **Built on upstream [Basalt](https://github.com/jesdga95/basalt)** (`v0.12.0`, MIT License, Copyright © 2026 Jesús Gulfo — including live multi-adapter LoRA & control vectors, Hy4.1-flash, fused Qwen4 drafter/verify, Mistral 5 TC GDP scan & long-prompt IMA fix, Muse Glimmer `-232 MiB` STQ VRAM savings, and `2.4×` faster Windows RAM expert loading) with **Nest-LLM's custom Blackwell CUDA/C++ engine stack** (load-time **NVFP-Dual** & **NVFP4 `4.5 bpw`** int8 Tensor Core quantizers, gateless `relu²` EXL3 `v6/v8` + `EXL3_K8/10/12` dense trunk, SMEM candidate-selector caching, wave-exact STQ prefill, 32 GB ZERO-SSD GPU-homed tiering, and built-in runtime self-awareness). Splitting into **Nest-LLM** keeps our engine modifications clearly distinct from upstream Basalt and puts every supported model + hardware recipe into one clean branch flowchart.

---

## Hardware Flowchart — Pick Your System, Jump to Your Branch

**Build `main` once** — the single `Nest-LLM` binary runs **every** recipe below. Follow your hardware down to your branch:
