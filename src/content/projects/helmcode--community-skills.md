---
repo: "helmcode/community-skills"
name: "community-skills"
description: "Open source agent skills built at Helmcode"
readmeQualityOk: true
url: "https://github.com/helmcode/community-skills"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [60, 38]
stars: 10
forks: 1
openIssues: 10
closedIssues: 10
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2025-05-29T15:26:42Z"
lastCommitAt: "2026-12-29T10:29:13Z"
lastReleaseAt: "2026-12-10T16:47:28Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 69
maintainers: ["barckcode", "sre-helmcode", "borjaperfra"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f18a7d178c0465af7941df2e537f769f4315ae62951475bf2f25825c8001673/helmcode/community-skills"
---

# NaN community skills

Teach your coding agent how to use NaN tools. [Browse all skills](https://github.com/helmcode/community-skills/blob/HEAD/skills/) or start with a GPU price comparison.

## nan-gpu

Use [nan-gpu](https://github.com/helmcode/community-skills/blob/HEAD/skills/nan-gpu/SKILL.md) with any agent that can run shell commands. It helps you check a model, compare GPU offers and follow a job from launch to download.

Try an offline comparison with [CLI 0.2.20+](https://nan.builders/docs/cli-install) before signing in. Run `nan gpu engines` or give your agent this prompt.

> Use nan-gpu and `nan gpu engines --json` to decide whether an existing GGUF model can accept a LoRA and image input. Explain the trade-off and suggest an alternative. Stay offline and do not rent a GPU.

The agent should explain that GGUF accepts neither LoRA nor images and suggest checking a compatible Safetensors model with vLLM. See the [engine comparison](https://nan.builders/docs/dedicated-gpu#inference-engines). For an online test, start with a simulation quote. It needs no model, dataset or GPU allocation.
