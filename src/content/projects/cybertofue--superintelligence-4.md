---
repo: "CyberTofue/Superintelligence-4"
name: "Superintelligence-4"
description: "Superintelligence 4: 1.20B flagship SOTA frontier reasoning language model"
readmeQualityOk: true
url: "https://github.com/CyberTofue/Superintelligence-4"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "frontier", "llm", "ml", "nlp", "open-source", "pytorch", "reasoning"]
stars: 6
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-24T11:25:48Z"
lastCommitAt: "2026-12-29T13:50:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 34
maintainers: ["CyberTofue"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b29a20c6e21b461c3da44a929c9c97c4a58f819391fbf8126cafa848cdfa83f/CyberTofue/Superintelligence-4"
---

1.20B flagship SOTA frontier reasoning language model.

  Superintelligence 4 is the flagship model in the Superintelligence ecosystem, with each model designed to reach the reasoning frontier for its size.

## Architecture

- 1.20B inference parameter (1.25B with depth-2 pretraining MTP heads; 966M non-embedding parameters) deep-and-thin dense decoder-only transformer (32 layers, d_model 1536, 12Q/4KV 3:1 GQA with head_dim 128, Qwen3 151,936 vocab with native `<think>` / `<tool_call>` / `<tool_response>` tokens, 16K pretrain extended to 128K context via YaRN)
- Manifold-Constrained Hyper-Connections (mHC) expanding the residual highway to 4 parallel streams projected onto the Birkhoff polytope via Sinkhorn-Knopp for stable multi-stream reasoning
- Sandwich RMSNorm (pre- and post-sublayer), SwiGLU (d_ff 4608), and tied embeddings
- Dual-base RoPE (theta 10k local / 1M global) with native YaRN NTK-by-parts scaling + attention temperature `mscale` on global layers for 128K context
- Grouped-query attention with QK normalization, Value Residual connections, and head-specific Gated Attention
- Hybrid sliding-window (1024) and global attention (every 4th layer, including final layer)…
