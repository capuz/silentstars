---
repo: "Marchematics/qcc-transformer"
name: "qcc-transformer"
description: "Training-free KV cache compression for long-context LLMs. Bounded GPU prompt state, Triton paged attention and reusable document archives."
readmeQualityOk: true
url: "https://github.com/Marchematics/qcc-transformer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["kv-cache", "llm-inference", "long-context", "pytorch", "triton"]
stars: 128
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-01T00:34:33Z"
lastCommitAt: "2026-12-16T14:45:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 19
maintainers: ["Marchematics"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0a3c61361535d1bdbd61bbcc48f8551fba2fda1cc4ee1669a3bc9bb0d535b1e/Marchematics/qcc-transformer"
---

QCC keeps the prompt keys and values a model needs for its next answer.
It selects evidence per attention head, packs it into GPU pages and can recall
other pages from host memory when the question changes. It works with
pretrained models from 0.5B to 32B across Qwen, QwQ, Llama and Phi.

## <img src="https://raw.githubusercontent.com/Marchematics/qcc-transformer/HEAD/docs/assets/chart.svg" width="22" alt=""/> Performance highlights

| Dimension | Best result | Workload and comparison |
|---|---|---|
| [Prompt compression](#prompt-memory) | **19,948×** at 2M · **9,974×** at 1M | 112 GiB dense KV → 5.75 MiB on GPU. This timing configuration failed retrieval. |
| [Compression with retrieval](#prompt-memory) | **4,688×** smaller KV payload · **20/20** correct | Llama-3.1-8B, 75K tokens, 64 positions per head, INT4. |
| [LongBench · 32B](#quality-controls) | **102.13%** of Full at **163.5×** | QwQ-32B, 27 examples. The larger 180-example run retained 88.29% at 77.7×. |
