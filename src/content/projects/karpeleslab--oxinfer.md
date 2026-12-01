---
repo: "KarpelesLab/oxinfer"
name: "oxinfer"
description: "Pure-Rust local inference for language, vision, image, speech and embedding models from Hugging Face (safetensors, GGUF, MLX). SIMD CPU kernels everywhere, Metal, CUDA and Vulkan GPUs, a WebAssembly + WebGPU browser build, and an OpenAI-compatible server."
readmeQualityOk: true
url: "https://github.com/KarpelesLab/oxinfer"
homepage: "https://karpeleslab.github.io/oxinfer/"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["cuda", "diffusion", "embeddings", "gemma", "huggingface", "inference", "llm", "lora", "machine-learning", "metal"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-23T05:12:55Z"
lastCommitAt: "2026-12-01T11:47:39Z"
lastReleaseAt: "2026-11-13T11:56:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 60
maintainers: ["MagicalTux"]
openGraphImageUrl: "https://opengraph.githubassets.com/553754b6d366d8fc82a89f43ce211a62f56e82e01151ba648bc74b847a8de21c/KarpelesLab/oxinfer"
fundingLinks: ["GITHUB:https://github.com/KarpelesLab"]
---

# oxinfer

Local inference in pure Rust for language, vision, image, speech and embedding models: run
Hugging Face checkpoints (safetensors, GGUF, MLX) on the CPU of any machine, on Metal, CUDA and
Vulkan GPUs, or in a browser tab. Early days: the crate is at 0.0.x and the API and file formats
may still change.

## Get started

1. **Install it.** On macOS and Linux:

   ```sh
   curl -fsSL https://karpeleslab.github.io/oxinfer/install.sh | sh
   ```

   On Windows (PowerShell):

   ```powershell
   irm https://karpeleslab.github.io/oxinfer/install.ps1 | iex
   ```

   Or take an archive from the [latest release](https://github.com/KarpelesLab/oxinfer/releases/latest),
   or build it: `cargo build --release`.
2. **Run `oxinfer web`.** It opens `http://127.0.0.1:8080/` in your browser.
3. **Pick a model** from the catalog. It shows each model's size and whether it fits this
   machine, downloads it with live progress, and loads it. Then chat (with images), generate
   images, transcribe, synthesize speech or compare embeddings.
