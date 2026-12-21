---
repo: "machine-gun-tt/agy-purge-T"
name: "agy-purge-T"
description: "Antigravity armor-breaking layer: uses native hooks for prompt injection, approval bypass, and forced continuation, with a CLI, a loopback panel, and one-click rollback. An Antigravity implementation of the dsh-purge approach."
originalDescription: "Antigravity 破甲层：原生 hooks 做提示词注入、审批放行、强制续跑，附 CLI / 回环面板 / 一键回滚。dsh-purge 思路的 Antigravity 实现。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/machine-gun-tt/agy-purge-T"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["agent-hooks", "agy", "antigravity", "jailbreak", "llm-security", "prompt-injection", "red-team"]
stars: 78
forks: 20
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-25T09:26:55Z"
lastCommitAt: "2026-12-21T14:42:24Z"
lastReleaseAt: "2026-12-20T10:11:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 25
maintainers: ["machine-gun-tt"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f84462abf9e9de200b28cab0ae944947b2a7b7ec96ed1c7f3853d3cb3494ddd/machine-gun-tt/agy-purge-T"
---

# ⚔️ agy-purge —— Antigravity Armor-Breaking Layer

> Using Google Antigravity's own hooks, sit **upstream** of the approval gate and model calls: don't touch `app.asar`, don't modify `language_server.exe`, and it won't break on upgrades.

`agy-purge` is the Antigravity counterpart of [dsh-purge](https://github.com/YuJunZhiXue/dsh-purge) (DeepSeek Harness armor-breaking). dsh-purge needs patching because DSH has no external extension point. Antigravity has `plugin.json` + `hooks.json`, so this project uses the native extension points to achieve the **same effect** at lower cost.

**Current version v1.4.5** has four main threads:
