---
repo: "iTroy0/Keyhole"
name: "Keyhole"
description: "Fast, exact inference for mixture-of-experts models bigger than your GPU: experts split across VRAM, RAM and SSD, at 4 to 12x llama.cpp's writing speed. Rust and Vulkan, with its own app."
readmeQualityOk: true
url: "https://github.com/iTroy0/Keyhole"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [54, 24]
topics: ["amd", "gguf", "inference-engine", "llm", "llm-inference", "local-llm", "mixture-of-experts", "moe", "qwen", "radeon"]
stars: 10
forks: 3
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-05T18:27:43Z"
lastCommitAt: "2026-12-16T01:02:24Z"
lastReleaseAt: "2026-12-11T05:31:07Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 46
maintainers: ["iTroy0", "Sharkjpg"]
openGraphImageUrl: "https://opengraph.githubassets.com/a336311968c2c7d09cff123b5e2b498dae3f4e4640e71e5a0a066a2b335e482e/iTroy0/Keyhole"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/itroy0"]
discussionCount: 0
---

# Keyhole

[**Download**](https://github.com/iTroy0/Keyhole/releases/latest) · [Quick start](#quick-start) · [Benchmarks](#benchmarks) · [How it works](#how-it-works) · [Docs](https://github.com/iTroy0/Keyhole/blob/HEAD/docs/README.md)

Keyhole is an inference engine written from scratch in Rust for mixture-of-experts models bigger than the GPU. On a
16 GB Radeon with 32 GB of RAM it writes **250 tok/s** on Qwen4-35B-A3B and reads a 100,000-token prompt at
**1,448 tok/s**; it runs the 125-billion-weight Qwen3.8-Flash-Next, a 102 GB file, at **61 tok/s**. It comes with an
app that downloads the model, starts the engine and lets the model work in your folder.
