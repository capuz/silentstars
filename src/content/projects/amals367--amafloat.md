---
repo: "AmaLS367/AmaFloat"
name: "AmaFloat"
description: "Lossless BF16 weight compression and CUDA inference for LLMs in Rust. Bit-exact weights, ~33% less weight memory, and faster decoding."
readmeQualityOk: true
url: "https://github.com/AmaLS367/AmaFloat"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [44, 44]
topics: ["bf16", "cuda", "deep-learning", "entropy-coding", "gpu", "gpu-acceleration", "huffman-coding", "inference-engine", "llm", "llm-inference"]
stars: 37
forks: 3
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-06T21:55:55Z"
lastCommitAt: "2026-12-16T16:24:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 40
maintainers: ["AmaLS367", "dependabot[bot]", "watchowski"]
openGraphImageUrl: "https://opengraph.githubassets.com/ced897e41fe306ebc5d1d64ac75e90580e50a7229cb28d79689e084b66d89179/AmaLS367/AmaFloat"
---

**AmaFloat** is a lossless compression codec and CUDA inference runtime for BF16 LLM weights written in pure Rust and CUDA: **same outputs, less VRAM, faster decode**.

Each BF16 weight gets only the bits its exponent actually needs instead of a flat 16 bits. Weights stay compressed in VRAM and are decoded on the fly in registers inside the GEMV kernel — with zero calibration data and zero quantization error.

- 🎯 **Bit-exact lossless BF16.** Compresses weights to **~67%** of their BF16 size with a **SHA-256 bit-identical** roundtrip, zero perplexity loss, and no calibration dataset.
