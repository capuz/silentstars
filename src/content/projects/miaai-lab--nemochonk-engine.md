---
repo: "MiaAI-Lab/NemoChonk-Engine"
name: "NemoChonk-Engine"
description: "Run the FAT CAT Nano on your Spark or RTX PRO 6000"
readmeQualityOk: true
url: "https://github.com/MiaAI-Lab/NemoChonk-Engine"
language: "Cuda"
languages: ["Cuda"]
languagePcts: [77]
stars: 55
forks: 19
openIssues: 2
closedIssues: 10
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-12-22T15:40:29Z"
lastCommitAt: "2026-12-27T18:20:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 21
maintainers: ["MiaAI-Lab"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d3c3e4e0f4311f0c553ca9ebc692597d3a8fe3a060c34a5b59770ec16a0916c/MiaAI-Lab/NemoChonk-Engine"
---

A custom, bare-metal **C++17 / C11 / CUDA 13** inference engine built from scratch for **`mistralai/NemoChonk-Nano-95B-A7B-Preview`** (single GPU) and **`mistralai/NemoChonk-Flash-422B-A24B-Preview`** (multi-Spark TP=2 / TP=4 over ConnectX-7 RoCE v2 + NFSv4.2) on **NVIDIA DGX Spark (`SM121` / GB10)** and **NVIDIA RTX PRO 6000 Blackwell (`SM120`)**.

---

## Supported Models, Modes & Shared KV Pool

All modes share a single dynamic **paged FP8 KV + planar FP8 DSA Lightning Indexer pool** (`256` tokens/page) with copy-on-write (COW) prefix sharing across concurrent sessions. Every session can grow up to **`max_seq_len`** (default **`1,048,576`** / `1M` on Flash) drawn from the shared pool.
