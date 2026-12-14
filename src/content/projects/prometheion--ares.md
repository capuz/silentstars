---
repo: "prometheion/ares"
name: "ares"
description: "Cutting-edge of LLM self-hosting performance on Linux with Rust for latest local models."
readmeQualityOk: true
url: "https://github.com/prometheion/ares"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 6
forks: 2
openIssues: 88
closedIssues: 126
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-09T19:22:52Z"
lastCommitAt: "2026-12-14T19:52:02Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 91
undervaluedScore: 53
maintainers: ["Piggidragon"]
openGraphImageUrl: "https://opengraph.githubassets.com/2da07dc212efd7f53a640d1b0e3bfe9c9cee772c27059efed9d6dbd020e9d74b/prometheion/ares"
discussionCount: 0
---

Linux · NVIDIA (CUDA 13) · AMD and Intel (Vulkan) · Apache 2.0

Ares is a local inference server for GGUF models on one to a few consumer GPUs. It is compatible
with the OpenAI and Anthropic APIs, so agents such as Claude Code work with it.

- **Less memory, same speed.** A mixture of experts far larger than the VRAM keeps its
  experts in VRAM, RAM and on the SSD, each byte where it gains most. The goal is the speed of
  engines that hold the whole model in RAM, in a fraction of that RAM, under one limit you set.
- **Many requests at once.** Agents and users run side by side, each with its own context. A
  long prompt is read beside running answers, not ahead of them, and every conversation's next
  turn starts from the prompt cache.
- **Several models at once.** Mixtures loaded side by side share one expert cache, which leans
  towards the model in use.

> **Ares is experimental.** There is no release yet, and options, the API and the files it keeps
> change without notice.

## Get started

**You need**
