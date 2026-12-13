---
repo: "GooDAnDReaDY/dsh-subscriptions"
name: "dsh-subscriptions"
description: "OAuth subscription LLM providers for DeepSeek Harness: ChatGPT Codex, Claude, Grok, Antigravity, Kimi, GLM, Cursor, Kiro, Copilot, Qwen, ERNIE, Spark, JetBrains, Perplexity, Replit, Cody"
readmeQualityOk: true
url: "https://github.com/GooDAnDReaDY/dsh-subscriptions"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["deepseek-harness", "dsh", "dsh-plugin"]
stars: 30
forks: 8
openIssues: 0
closedIssues: 32
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-21T12:01:54Z"
lastCommitAt: "2026-12-13T19:18:49Z"
lastReleaseAt: "2026-08-26T10:32:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 44
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/0264843130a8c26871e868e7134d9977400b8e4a86447b316193e0d0f594ff59/GooDAnDReaDY/dsh-subscriptions"
---

# 📦 @goodandready/dsh-subscriptions

      ⭐ <strong>If you like this plugin, please star it on GitHub</strong> — it shows me that the plugin is useful to you and motivates me to keep developing it.
      🐛 <strong>If you find a bug or would like to request a feature</strong>, open a GitHub issue in any language — I will review your proposal and implement useful suggestions in a future plugin version.

---

## ⚡ Overview

**`dsh-subscriptions`** bridges your paid personal AI subscriptions directly into **DeepSeek Harness** as first-class LLM providers.

Instead of burning expensive pay-as-you-go API credits for everyday agent tasks, `dsh-subscriptions` authenticates your existing web subscriptions through standard OAuth PKCE. It adds **multi-account rotation pools** that switch accounts when a rate limit or cooldown is reached, **preemptive quota switching** before a window runs dry, and an **in-process Cordis service (`ctx.subscriptions`)** that powers sibling plugins such as [`dsh-image-gen`](https://github.com/GooDAnDReaDY/dsh-image-gen) and [`dsh-grok-xsearch`](https://github.com/GooDAnDReaDY/dsh-grok-xsearch) with zero token leakage.
