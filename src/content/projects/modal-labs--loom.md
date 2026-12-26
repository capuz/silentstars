---
repo: "modal-labs/loom"
name: "loom"
description: "Distributed LLM training made simple and fast"
readmeQualityOk: true
url: "https://github.com/modal-labs/loom"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["fsdp", "llm", "lora", "megatron", "tinker", "torch", "gpu"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 5
watchers: 4
contributors: 16
recentReleases: 0
createdAt: "2026-12-11T20:27:43Z"
lastCommitAt: "2026-12-26T23:45:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 52
maintainers: ["ekzhang", "jvmncs", "annika-modal"]
openGraphImageUrl: "https://opengraph.githubassets.com/32576800ee6a98345538e3a0d68b88cd4e0efe8c2f9593e7f27b52f8d1a38457/modal-labs/loom"
---

# Loom

Loom is a fast, lightweight training engine for LLM post-training.

It supports supervised fine-tuning and reinforcement learning for large MoE models. Loom is designed around native precision, bitwise determinism, batch-invariance, and efficient multi-LoRA. It's simple and fast from experiment to production.

## Design principles

- Only support FSDP, EP (MoonEP-style) and CP (AllGather-KV).
- Training is bitwise deterministic, batch-invariant, and KL0-friendly. Use stochastic rounding.
- Always LoRA-first. Run frozen base models at native precision.
- Kernels should be fast by default, and unnecessary options should be removed.
- Focus on Blackwell performance (B200/GB200, B300/GB300).

## Getting started

[`loom.Trainer`](https://github.com/modal-labs/loom/blob/HEAD/loom/train.py) runs microbatches and updates each adapter on its own schedule. This code snippet trains a rank-32 LoRA on GPT-OSS-20B with supervised fine tuning.
