---
repo: "yaowan233/nonebot-plugin-ai-groupmate"
name: "nonebot-plugin-ai-groupmate"
description: "A group chat agent that makes agent decisions based on langchain"
originalDescription: "基于 langchain 进行 agent 决策的群聊智能体"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yaowan233/nonebot-plugin-ai-groupmate"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 14
forks: 2
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-04-24T10:12:44Z"
lastCommitAt: "2026-12-20T09:38:48Z"
lastReleaseAt: "2026-07-01T11:46:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 70
maintainers: ["yaowan233", "kusadact"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e9761134fa6c294d44ec6eaa9a54f6cedf920e655fb59c3e4f29c5a65f2ba31/yaowan233/nonebot-plugin-ai-groupmate"
---

## ✨ nonebot-plugin-ai-groupmate ✨

## 📖 Introduction
Version 2.0 update: lightweight dependencies, with all calls made through APIs, so it can run on virtually any device.

This plugin mainly uses a langchain agent for decision-making, with langchain calling tools to carry out a series of tasks.

Want to use your own ChatGPT subscription to simulate group or private chats? See [How to authorize and enable a ChatGPT subscription](#chatgpt-订阅授权).

### Cross-group observation (experimental feature)

After you configure linked groups, the Bot periodically observes human-written text, at low frequency, from groups it has recently interacted with, and extracts sourced activity or project clues. When a related question comes up in another group in the same linked group set, these clues can serve as background for the answer. When the Bot is explicitly @-mentioned, it can also be asked to query another linked group and report back after receiving a reply. The Bot also judges relevance and may proactively share clues when an active linked group discusses the same event.
