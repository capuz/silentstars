---
repo: "StevenWang-CY/SILKern."
name: "SILKern."
description: "Sparse-attention kernels with bit-identical output, however many GPUs share the KV cache, for Apple silicon and CUDA"
readmeQualityOk: true
url: "https://github.com/StevenWang-CY/SILKern."
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["context-parallelism", "cuda", "cuda-graphs", "determinism", "gpu-kernels", "inference-optimization", "kv-cache", "llm-inference", "paged-attention", "pytorch"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-08-04T08:33:08Z"
lastCommitAt: "2026-12-27T12:31:14Z"
lastReleaseAt: "2026-12-27T12:46:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 47
maintainers: ["StevenWang-CY"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f9f579e56e86eecce438c89a2c00fec925d148362ee6c4c0c0531a44ea3aedf/StevenWang-CY/SILKern."
---

Sparse-attention kernels with bit-identical output, however many GPUs share the KV cache.<br>
For Apple silicon and CUDA.

[Report](https://github.com/StevenWang-CY/SILKern./blob/HEAD/docs/report.md) · [Guide](https://github.com/StevenWang-CY/SILKern./blob/HEAD/docs/guide.md) · [Contract](https://github.com/StevenWang-CY/SILKern./blob/HEAD/docs/contract.md) · [Evidence](https://github.com/StevenWang-CY/SILKern./blob/HEAD/evidence/README.md) · [Changelog](https://github.com/StevenWang-CY/SILKern./blob/HEAD/CHANGELOG.md)

Decode context parallelism (DCP) deals the tokens of a KV cache out to several ranks in turn,
usually one GPU each. Every rank computes its part of the attention sum, and the parts are added.
Floating-point addition is not associative, so the output depends on the number of ranks, and greedy
text soon diverges.

Sparse attention reads only the tokens that a selector chose. SILKern puts token *t* in strand *t*
mod 32. The number of ranks divides 32, so no strand spans two ranks. Each strand has a sum of its
own, and the 32 sums are always added along the same tree. The number of ranks decides where a node
of the tree is computed, and nothing else.
