---
repo: "originalFactor/QwenBotQ"
name: "QwenBotQ"
description: "A QQ robot based on nonebot2 and napcatQQ"
originalDescription: "A QQ robot based on nonebot2 and napcatQQ"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/originalFactor/QwenBotQ"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-07-24T18:12:29Z"
lastCommitAt: "2027-01-01T11:40:14Z"
lastReleaseAt: "2024-08-28T05:30:26Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 86
undervaluedScore: 65
maintainers: ["originalFactor", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/79650a0afb24eabe6fabd067f4c93ab4159002aeb170efec8fed0ae8976d2ba9/originalFactor/QwenBotQ"
fundingLinks: ["CUSTOM:https://afdian.com/a/qwenbotq"]
discussionCount: 0
---

# QQ Entertainment Bot

An entertainment-oriented QQ bot powered by Nonebot2 + NapCatQQ

## Features

- **AI Chat**: Connects to OpenAI-compatible APIs via Pydantic AI, supporting multiple models, custom prompts, declarative tools, and optional web search.
- **Natural-language operations**: The harness pre-registers internal tools for check-in, points, transfers, today's binding, gallery search, group management, and session settings, invoked according to current permissions. It can silently abort when woken by mistake.
- **Session context**: Persists model history to MongoDB per group or private chat, and automatically summarizes it when nearing the limit. The model can view quoted messages by message ID, or read recent chat history anchored to the current trigger.
- **Tool-based replies**: The model sends replies in parts as processing progresses, via the `send` tool. Body text is written only to logs. Quotes expand one level by default, and both message IDs and quote IDs are preserved.
- **Image recognition and search**: Image search with an optional ExHentai source (requires Cookies).
