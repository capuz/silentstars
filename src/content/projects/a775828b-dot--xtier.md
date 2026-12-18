---
repo: "a775828b-dot/xtier"
name: "xtier"
description: "Cross-tier CPU/GPU hybrid MoE inference for SGLang (plugin, tracks upstream main)"
originalDescription: "Cross-tier CPU/GPU hybrid MoE inference for SGLang (plugin, tracks upstream main)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/a775828b-dot/xtier"
language: "Python"
languages: ["Python"]
languagePcts: [75]
stars: 106
forks: 18
openIssues: 2
closedIssues: 10
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-10-22T15:43:18Z"
lastCommitAt: "2026-12-18T05:38:58Z"
lastReleaseAt: "2026-11-23T07:49:58Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 96
undervaluedScore: 36
maintainers: ["AllocatorXy", "Yoongger", "Cyrusxc5"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbc38151c9494039bc55b229146c5245b801c1403bf1f98b0b933154d9270aa5/a775828b-dot/xtier"
discussionCount: 0
---

# XTier

[English](https://github.com/a775828b-dot/xtier/blob/HEAD/docs/README.en.md) · [文档目录](https://github.com/a775828b-dot/xtier/blob/HEAD/docs/README.md) · [快速开始](https://github.com/a775828b-dot/xtier/blob/HEAD/docs/quickstart.md) · [支持情况](https://github.com/a775828b-dot/xtier/blob/HEAD/docs/support.md)

XTier is a plugin for the official [SGLang](https://github.com/sgl-project/sglang) (tracking the `main` branch) that performs CPU/GPU tiered MoE inference: hot experts stay resident in GPU memory, the rest are placed in system memory and scheduled adaptively by hotness; NVMe is used only for large embedding tables (DeepSeek Engram, Qwen PLE) or an optional cold-expert tail pool.

**Status: early development** ([work plan](https://github.com/a775828b-dot/xtier/blob/HEAD/docs/PLAN.md)). Inkling-2-Small, Hunyuan-4-Flash NVFP4, DeepSeek V4.1 Flash 1214 / 1017, Qwen3.8 Flash Next, and GLM-5.3 Flash run on the official SGLang `main`; MiniMax-M3.1-Flash development is paused.
