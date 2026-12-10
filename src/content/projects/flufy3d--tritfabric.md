---
repo: "flufy3d/TritFabric"
name: "TritFabric"
description: "An FPGA-accelerated ternary LLM inference engine with heterogeneous computing, adaptive sparse attention, and ultra-long context support — without retraining."
readmeQualityOk: true
url: "https://github.com/flufy3d/TritFabric"
language: "C++"
languages: ["C++"]
languagePcts: [71]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-12-05T15:12:27Z"
lastCommitAt: "2026-12-10T15:52:48Z"
lastReleaseAt: "2026-12-10T15:19:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 48
maintainers: ["flufy3d"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a4ec6e8367ecb2999f723ba718cda65fda5acb433464a43ddb8eda7358e0c66/flufy3d/TritFabric"
---

# TritFabric

### A 35B LLM. No GPU. 20+ tok/s on a $50 FPGA and a 2014 PC.

▶ **[Watch the 2-minute trailer on YouTube](https://youtu.be/EkcDacI6ET0)**

| Speed (64K context) | Context | Accelerator price | Accelerator power | GPU |
|:---:|:---:|:---:|:---:|:---:|
| **20.87 tok/s** (30.35 with lossless speculation) | **128K** (full Q8 KV) | **$50**¹ | **~25 W**² | **none** |

**Accelerator price and power vs. the GPUs people buy for local AI**¹ ²

| Accelerator | Price (USD) | Power |
|---|---:|---:|
| **Microsoft FPGA 1768 (TritFabric)** | **$50** | **~25 W (est.)** |
| Tesla P40 24 GB | $285 | 250 W |
| RTX 2080 Ti 22 GB (modded) | $500 | 250 W |
| Instinct MI50 32 GB | $550 | 300 W |
| RTX 3090 24 GB | $1,600 | 350 W |
| RTX 5090 32 GB | $1,999 (launch MSRP) | 575 W |
| RTX 4090 24 GB | $3,250 | 450 W |
