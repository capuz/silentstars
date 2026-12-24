---
repo: "AmaLS367/AmaFloat"
name: "AmaFloat"
description: "Lossless BF16 weight compression and CUDA inference for LLMs in Rust. Bit-exact weights, ~33% less weight memory, and faster decoding."
readmeQualityOk: true
url: "https://github.com/AmaLS367/AmaFloat"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["bf16", "cuda", "deep-learning", "entropy-coding", "gpu", "gpu-acceleration", "huffman-coding", "inference-engine", "llm", "llm-inference"]
stars: 64
forks: 7
openIssues: 2
closedIssues: 12
watchers: 0
contributors: 5
recentReleases: 3
createdAt: "2026-12-06T21:55:55Z"
lastCommitAt: "2026-12-24T10:49:54Z"
lastReleaseAt: "2026-12-24T05:10:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 40
maintainers: ["AmaLS367", "GavChap", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5498f5fb5cd23eef007e6bf3ce3cb398d77ea3336eb4e0a33dd06bb9a8ec5c0c/AmaLS367/AmaFloat"
fundingLinks: ["GITHUB:https://github.com/AmaLS367"]
---

**AmaFloat** is a lossless compression codec and multi-backend inference runtime for BF16 LLMs and diffusion models written in pure Rust, CUDA, Vulkan, and Metal: **bit-identical outputs, ~33% less VRAM, faster decode**.

Each BF16 weight gets only the bits its exponent actually needs instead of a flat 16 bits. Weights stay Huffman-coded in VRAM and are decoded on the fly in registers inside the GEMV kernel — with zero calibration data, zero perplexity loss, and zero quantization error.
