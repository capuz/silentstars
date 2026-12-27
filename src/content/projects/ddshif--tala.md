---
repo: "ddshif/TALA"
name: "TALA"
description: "TALA (Token-Anchored Latent Attention) shares token-derived KV memory across layers, with looped, non-loop, and sliding-window variants."
readmeQualityOk: true
url: "https://github.com/ddshif/TALA"
homepage: "https://ddshif.github.io/TALA/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["attention-mechanism", "kv-cache", "language-model", "latent-attention", "llm", "long-context", "looped-transformer", "model-architecture", "pretraining", "pytorch"]
stars: 14
forks: 1
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-29T08:26:23Z"
lastCommitAt: "2026-12-27T15:27:54Z"
lastReleaseAt: "2026-12-11T06:07:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 38
maintainers: ["ddshif"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1476409241/6924683a-6be5-4402-8c5e-84a3cd1d7764"
---

💡 <a href="#architecture">Method</a> ·
  🤗 <a href="https://huggingface.co/collections/zdh2026/tala-research-models">Models</a> ·
  🚀 <a href="#quick-start">Quick start</a> ·
  🛠️ <a href="#python-api">Code</a> ·
  ⚡ <a href="https://ddshif.github.io/TALA/#results">Benchmarks</a> ·
  📜 <a href="#citation-and-license">Citation</a>

**Token-Anchored Latent Attention (TALA)** combines cross-layer KV sharing with cross-loop KV compression. Each token contributes one **Base** projected from its embedding. Each layer visit adds a small **Stage** from the current hidden state. Layer-specific projections combine the two, so layers can share a latent while producing distinct keys and values.

In our 1.2B looped Transformer, 26 layers run four times. TALA cuts persistent KV storage from 677.6 to 55.6 KiB per token (**12.2×** vs. vanilla looped attention). The same design works in a [conventional Transformer with a single pass](#non-loop-results).

> 🌐 [Explore the method](https://ddshif.github.io/TALA/#write) with *river bank* and *local bank*. Same token, **same Base**, **different Stages**.
