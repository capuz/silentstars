---
repo: "masknull/dsh-qoder-connect"
name: "dsh-qoder-connect"
description: "Connect Qoder (China and international editions) to DeepSeek Harness via PAT: sidebar quota display, context window switching, model on/off toggling, and daily automatic check-in. Qoder CN & Global models for DeepSeek Harness via PAT. Supports DSH 0.2.1-rc.1+."
originalDescription: "将 Qoder（国内版/国际版）以 PAT 接入 DeepSeek Harness —— 侧栏额度展示、上下文窗口切换、模型自由开关、每日自动签到。Qoder CN & Global models for DeepSeek Harness via PAT. 支持 DSH 0.2.1-rc.1+。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/masknull/dsh-qoder-connect"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["deepseek", "deepseek-harness", "dsh-plugin", "qoder", "qoder-cn", "dsh"]
stars: 73
forks: 13
openIssues: 3
closedIssues: 25
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-09-19T07:22:00Z"
lastCommitAt: "2026-12-18T05:35:02Z"
lastReleaseAt: "2026-09-25T07:11:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 40
maintainers: ["JeffTsuiCUG", "sixzjd", "lgzzzz"]
openGraphImageUrl: "https://opengraph.githubassets.com/993d17a501cb5e1766065eabbabbed118683044a897d7bf60a09eb612f35de75/masknull/dsh-qoder-connect"
discussionCount: 0
---

> **Warning**
>
> Qoder's recent releases have been rough: they're either queued or rate-limited, and the author no longer uses Qoder. Responses to issues and PRs may be slow, and the repository or email may only be checked once every day or two.

[English](https://github.com/masknull/dsh-qoder-connect/blob/HEAD/README.en.md) | **Simplified Chinese**

A community plugin that connects **Qoder subscription** models to [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH) via personal access tokens (PAT). One plugin serves both Qoder product lines. Each has its own settings card, provider, and set of credentials and model catalog, and they don't mix with each other:

| Edition | provider id | Card title (Chinese UI) | PAT generation site |
|---|---|---|---|
| Domestic (China) | `qoder` | Qoder（国内版） | qoder.com.cn |
| Global (international) | `qoder-global` | Qoder Global（国际版） | qoder.com |
