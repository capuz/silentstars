---
repo: "KempnerInstitute/KempnerForge"
name: "KempnerForge"
description: "PyTorch-native framework for fault-tolerant distributed training of foundation models on AI clusters"
readmeQualityOk: true
url: "https://github.com/KempnerInstitute/KempnerForge"
homepage: "https://kempnerinstitute.github.io/KempnerForge/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai", "distributed-training", "gpu-computing", "pytorch", "scaling", "fault-tolerance", "foundational-models", "kempner", "llm", "machine-learning"]
stars: 25
forks: 7
openIssues: 18
closedIssues: 441
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-04-03T10:22:32Z"
lastCommitAt: "2026-12-16T14:44:31Z"
lastReleaseAt: "2026-04-20T22:27:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 55
maintainers: ["Naeemkh", "amazloumi", "ChinesePrince07"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c30afd6ad41ea89942ee5825c52ef792fcbce5c95a7e515d4800f8b71e6e584/KempnerInstitute/KempnerForge"
discussionCount: 2
---

PyTorch-native framework for fault-tolerant distributed training of foundation models on AI clusters.

## AI / NeuroAI use cases

- **Scaling law experiments**: train the same architecture at different sizes by changing `dim`, `n_layers` and the head counts in a TOML config; the training presets in `configs/train/` range from a 20M-parameter debug model to 70B. FSDP, tensor, expert, and pipeline parallelism are set in the same config.
- **Mechanistic interpretability**: activation extraction hooks at any layer with CPU offload (under tensor parallelism, each capture is gathered to the full tensor, projections included; `q_norm` and `k_norm`, which see only a rank's heads, are refused); attention weight capture records each head's softmax(QK^T/√d) matrix.
- **Sparse architecture research**: switch between dense and MoE by setting `moe.num_experts` in `[model.moe]` (0 for dense, >0 for MoE). Softmax top-k or DeepSeek-V3 sigmoid routing, shared experts, fine-grained experts, configurable MoE frequency.
- **Optimizer and scheduler comparison**: 4 optimizers (AdamW, Muon, Lion, Schedule-Free AdamW) × 6 LR schedulers, composable via config. Data annealing phases for curriculum learning.
