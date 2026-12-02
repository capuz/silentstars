---
repo: "mickeyttsc/magpie-fpk"
name: "magpie-fpk"
description: "Magpie for fnOS (飞牛): consolidates the models and providers for all AI coding agents in one place, with fpk install packages automatically built to follow the upstream yetone/magpie"
originalDescription: "Magpie for fnOS (飞牛) — 把所有 AI 编程 Agent 的模型与供应商收在一处，跟随上游 yetone/magpie 自动构建的 fpk 安装包"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/mickeyttsc/magpie-fpk"
homepage: "https://github.com/yetone/magpie"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [69, 31]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-22T08:02:46Z"
lastCommitAt: "2026-12-01T23:50:32Z"
lastReleaseAt: "2026-10-23T04:03:27Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 58
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/691de0566e204f94c88e3ad44c5a91d042b43fc140368c42b48684bd6181ed68/mickeyttsc/magpie-fpk"
---

# magpie-fpk

Packages [yetone/magpie](https://github.com/yetone/magpie) as an **fpk installation package for the fnOS (飞牛) App Center**, and automatically follows upstream for new packages.

- Developer (upstream): [yetone](https://github.com/yetone)
- Packager (this fork): Mickey · [mickeyttsc/magpie-fpk](https://github.com/mickeyttsc/magpie-fpk)

## What is magpie

Unified model selection for all AI coding agents: Claude Code runs Kimi, Codex runs DeepSeek, Gemini CLI runs GLM, all switchable in one interface. Behind it is a gateway running on the local machine that supports the OpenAI, Anthropic, and Gemini protocols at the same time and converts between them.

After installation:

| Purpose | Address |
|---|---|
| Web admin interface | `http://<NAS-IP>:3430` (the desktop icon opens it directly, no key input needed) |
| Gateway (OpenAI-compatible) | `http://<NAS-IP>:3425` `/v1` |
| Gateway (Anthropic / Gemini) | Same port `3425`, call using each protocol's own path |

Gateway keys for clients are created one at a time on the **Gateway** page of the interface, can be revoked at any time, and should not be shared.
