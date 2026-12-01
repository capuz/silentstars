---
repo: "ashhart/TFQ"
name: "TFQ"
description: "TensorFold Native Quantisation"
readmeQualityOk: true
url: "https://github.com/ashhart/TFQ"
language: "Python"
languages: ["Python", "Cuda"]
languagePcts: [39, 23]
stars: 33
forks: 3
openIssues: 1
closedIssues: 12
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-11-25T00:25:20Z"
lastCommitAt: "2026-12-01T21:47:28Z"
lastReleaseAt: "2026-11-29T20:39:20Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 46
maintainers: ["ashhart", "jschmied", "Bizuayeu"]
openGraphImageUrl: "https://opengraph.githubassets.com/3cee442f27eb4538e0f8a0dfa924e08817ff74b258ed5a06a756411996883f5c/ashhart/TFQ"
---

# TFQ — TensorFold Native Quantization

**Cross-Platform: Apple Silicon (Metal) & NVIDIA GPUs (CUDA `sm_80+`) · Multi-GPU/Node TP · Single-Repo HTTP Range Pull · PyTorch / Hugging Face / vLLM & TensorFold**

**TFQ** (powered by TensorFold's Weyl Golden-Angle 16-bit Gaussian trellis engine, with legacy `TFQ3` / `TFQ4` checkpoints supported transparently) gives every model clean quality tiers and automatic hardware-memory fitting — **without bit-width guesswork**:

| Tier | Alias / Grade | Positioning | Typical Density |
|---|---|---|---|
| **TFQ Ultra** | `ultra` · `45` · `tfq-45` | Studio reference — virtually indistinguishable from FP8/BF16 | `4.5` |
| **TFQ Pro** | `pro` · `40` · `tfq-40` | Flagship sweet spot — near-lossless with huge KV headroom | `4.0` |
| **TFQ Balanced** | `balanced` · `35` / `30` | Fast daily driver + massive context | `3.5 / 3.0` |
| **TFQ Compact** | `compact` · `25` · `tfq-25` | High-density hero tier (per-128-row-block & per-expert mixed) | `2.5` |
| **TFQ Micro** | `micro` · `20` · `tfq-20` | Maximum compression | `2.0` |
