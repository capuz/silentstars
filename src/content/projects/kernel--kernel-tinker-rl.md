---
repo: "kernel/kernel-tinker-rl"
name: "kernel-tinker-rl"
description: "Train computer use agents with RL using Kernel browsers and Tinker"
readmeQualityOk: true
url: "https://github.com/kernel/kernel-tinker-rl"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-12-17T04:03:43Z"
lastCommitAt: "2026-12-28T14:38:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 51
maintainers: ["kernel-internal[bot]", "rgarcia"]
openGraphImageUrl: "https://opengraph.githubassets.com/cababb903ec243ba45fd43da55646029fc50538d339594235ae75b4a95b64e91/kernel/kernel-tinker-rl"
---

# Browser Agent RL with Kernel + Tinker

Train a small text model to drive a real browser with reinforcement learning.

The agent has exactly one tool: `browser_repl`, which runs JavaScript in the [Kernel Browser REPL](https://github.com/kernel/kernel-images/blob/main/server/docs/repl.md), a persistent Node.js runtime attached to a cloud browser with helpers such as `gotoUrl`, `click`, `fillInput`, `accessibilitySnapshot`, and `js`. The model reads pages as text (accessibility snapshots, DOM queries) and acts by writing code. GRPO on [Tinker](https://tinker-docs.thinkingmachines.ai/) teaches it to use that tool well.

**Key technologies:**

- [**Kernel**](https://www.kernel.sh/docs) — cloud browsers, browser pools, and the Browser REPL
- [**Tinker**](https://tinker-docs.thinkingmachines.ai/) + [**tinker-cookbook**](https://github.com/thinking-machines-lab/tinker-cookbook) — LoRA RL training and sampling; the cookbook's `tool_use` library runs the multi-turn tool loop
- [**WebJudge**](https://github.com/OSU-NLP-Group/Online-Mind2Web) — LLM-as-judge reward from the [Online-Mind2Web benchmark](https://arxiv.org/abs/2504.01382)
