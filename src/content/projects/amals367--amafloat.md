---
repo: "AmaLS367/AmaFloat"
name: "AmaFloat"
description: "Lossless BF16 weight compression and CUDA inference for LLMs in Rust. Bit-exact weights, ~33% less weight memory, and faster decoding."
readmeQualityOk: true
url: "https://github.com/AmaLS367/AmaFloat"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["bf16", "cuda", "deep-learning", "entropy-coding", "gpu", "gpu-acceleration", "huffman-coding", "inference-engine", "llm", "llm-inference"]
stars: 75
forks: 11
openIssues: 1
closedIssues: 16
watchers: 1
contributors: 6
recentReleases: 6
createdAt: "2026-12-06T21:55:55Z"
lastCommitAt: "2026-12-27T10:37:27Z"
lastReleaseAt: "2026-12-26T06:40:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 40
maintainers: ["AmaLS367", "qwe795138426"]
openGraphImageUrl: "https://opengraph.githubassets.com/23cad2244b61117cda09b4384ed52dff0c1c9c9df4b33ffaa8e471e6cd1b350c/AmaLS367/AmaFloat"
fundingLinks: ["GITHUB:https://github.com/AmaLS367"]
discussionCount: 1
---

**AmaFloat** is a lossless compression codec and multi-backend inference runtime for BF16 LLMs and diffusion models written in pure Rust, CUDA, Vulkan, and Metal: **bit-identical outputs, ~33% less VRAM, faster decode**.

Each BF16 weight gets only the bits its exponent actually needs instead of a flat 16 bits. Weights stay Huffman-coded in VRAM and are decoded on the fly in registers inside the GEMV kernel — with zero calibration data, zero perplexity loss, and zero quantization error.
