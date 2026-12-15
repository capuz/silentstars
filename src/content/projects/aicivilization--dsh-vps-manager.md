---
repo: "AIcivilization/dsh-vps-manager"
name: "dsh-vps-manager"
description: "VPS & SSH manager plugin for DeepSeek Harness (DSH): zero-token /vps- commands, an in-conversation web terminal, and AI server ops with risk-tiered confirmation. 在 DSH 里像 SSH 一样无感地用 VPS：零 token 命令、对话内终端、AI 分级确认运维。"
readmeQualityOk: true
url: "https://github.com/AIcivilization/dsh-vps-manager"
homepage: "https://aicivilization.github.io/dsh-vps-manager/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["ai", "ai-agent", "ai-agents", "deepseek", "deepseek-harness", "dsh", "dsh-plugin", "dsh-plugins", "linux", "self-hosted"]
stars: 8
forks: 2
openIssues: 1
closedIssues: 10
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-09-16T06:33:25Z"
lastCommitAt: "2026-12-15T09:55:27Z"
lastReleaseAt: "2026-09-29T00:58:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 66
maintainers: ["AIcivilization", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/24673dc3a10257cfbcd5518b3c4a11399d83e0dedd76aeb44e010889ab0ac316/AIcivilization/dsh-vps-manager"
---

# dsh-vps-manager

**Use your VPS inside DeepSeek Harness as seamlessly as over SSH: curated zero-token commands, plus the AI in the conversation can operate the server.**

**在 DSH 中和 SSH 一样无感地使用 VPS，除了精选的部分常用命令之外，使用时还能让对话中的大模型对 VPS 进行操作。**

**English** · [简体中文](https://github.com/AIcivilization/dsh-vps-manager/blob/HEAD/README.zh-CN.md)

---

## Overview

**Install**: search for `dsh-vps-manager` in the DSH plugin market and click install; or quit DSH completely and run the line below in a terminal (for command-line `dsh web`, replace `desktop` with `web`; see [Install](#install)). Then open DSH and add a machine under **Settings → VPS Manager**.

```bash
dsh plugin --profile desktop add dsh-vps-manager
```

Manage your VPS from DeepSeek Harness (DSH): check server status with commands that skip the model and cost no tokens, tell the AI what to do and let it work on the server, see how the server is doing on one page, open a real terminal or move files in the conversation when you want to do it yourself, and handle common installs and maintenance with recipes.
