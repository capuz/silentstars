---
repo: "MiaAI-Lab/DeepSeek-V4.1-Flash-1214-4x-DGX-Sparks"
name: "DeepSeek-V4.1-Flash-1214-4x-DGX-Sparks"
description: "DeepSeek-V4.1-Flash-1214 for 4x DGX Sparks (v1.5.1)"
readmeQualityOk: true
url: "https://github.com/MiaAI-Lab/DeepSeek-V4.1-Flash-1214-4x-DGX-Sparks"
homepage: "https://mia-ai.net"
language: "Cuda"
languages: ["Cuda", "Python"]
languagePcts: [40, 26]
stars: 86
forks: 22
openIssues: 4
closedIssues: 8
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-12-14T14:53:47Z"
lastCommitAt: "2026-12-17T11:22:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 35
maintainers: ["MiaAI-Lab", "njs-io", "habituallyidle"]
openGraphImageUrl: "https://opengraph.githubassets.com/5539cafa2628c0d635c08301beaef369cdc927df19a71caab25d6294b5d01ca3/MiaAI-Lab/DeepSeek-V4.1-Flash-1214-4x-DGX-Sparks"
---

Serve [**DeepSeek-V4.1-Flash-1214**](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) at native FP8/FP4 precision with **16M total live KV** (16 × 1M context slots) on four NVIDIA DGX Sparks (GB10, 128 GB each) at tensor-parallel 4, over either a **200G ConnectX-7 RoCE switch** (`./start.sh`) or a **switchless 4-box ConnectX-7 ring** (`./start-switchless.sh`).

```
spark1  rank 0: OpenAI (/v1/chat/completions), Anthropic (/v1/messages), /metrics, supervisor
spark2  rank 1 ┐
spark3  rank 2 ├ TP=4 workers over 200G ConnectX-7 RoCE (switch or switchless ring)
spark4  rank 3 ┘
```

What you get with `./start.sh`:
