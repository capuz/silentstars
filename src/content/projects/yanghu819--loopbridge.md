---
repo: "yanghu819/loopbridge"
name: "loopbridge"
description: "LoopBridge: Asymmetric prefill/decode looping (m > n) for looped LLMs with linear KV bridges and vLLM Dual-View Shadow APC."
readmeQualityOk: true
url: "https://github.com/yanghu819/loopbridge"
homepage: "https://huggingface.co/yanghu819/LoopBridge"
language: "Python"
languages: ["Python"]
languagePcts: [71]
topics: ["efficient-inference", "kv-cache", "llm", "looped-language-model", "ouro", "reasoning", "recurrent-depth", "rope", "test-time-compute", "universal-transformer"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-01T06:07:36Z"
lastCommitAt: "2026-12-20T09:38:01Z"
lastReleaseAt: "2026-11-21T13:19:01Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 57
maintainers: ["yanghu819"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba8d1835ee5a3f08dca5c7c0277258e45f6fdbffa85c5fff420bc129b24480ff/yanghu819/loopbridge"
---

[**Paper**](https://github.com/yanghu819/loopbridge/blob/HEAD/paper/loopbridge.pdf) · [**Checkpoints (HF**](https://huggingface.co/yanghu819/LoopBridge) / [**MS)**](https://modelscope.cn/models/torushy/LoopBridge) · [**Data (HF**](https://huggingface.co/datasets/yanghu819/LoopBridge-Data) / [**MS)**](https://modelscope.cn/datasets/torushy/LoopBridge-Data) · [**Results**](#core-results) · [**Method**](#how-it-works) · [**Quick Start**](#quick-start) · [**Reproduce**](https://github.com/yanghu819/loopbridge/blob/HEAD/REPRODUCE.md) · [**Citation**](#citation--license)

Looped Transformers reuse a shared block for *n* loops per token, even though at batch 1 parallel prompt prefill takes **<3%** of reasoning wall time while sequential decode takes **>97%**. **LoopBridge** decouples prefill depth (*m*) from decode depth (*n* < *m*) via a linear prompt KV bridge folded once after prefill at zero decode compute, paired with merged decode LoRA only when decode depth is out of distribution or long single-turn rollouts use uncapped sampling, and **Dual-View Shadow APC** (`Policy I-exact`) for multi-turn vLLM prefix caching.
