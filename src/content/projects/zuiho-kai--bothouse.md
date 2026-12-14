---
repo: "zuiho-kai/bothouse"
name: "bothouse"
description: "An AI team that lives in your group chat: it splits the work, remembers what it learns, and gets it done for you. An organizational agent for individuals and teams."
originalDescription: "住在你群聊里的AI团队：自己分活，记得学过的东西，替你把事干完。个人/团队可用的组织智能体。| An AI team that lives in your group chat: it splits the work, remembers what it learns, and gets it done for you. An organizational agent for individuals and teams."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zuiho-kai/bothouse"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [57, 20]
topics: ["ai-agents", "claude-code", "codex", "deepseek", "discord-bot", "feishu", "gemini-cli", "multi-agent", "shared-memory", "team-collaboration"]
stars: 399
forks: 67
openIssues: 46
closedIssues: 583
watchers: 0
contributors: 32
recentReleases: 10
createdAt: "2026-10-21T11:49:21Z"
lastCommitAt: "2026-12-13T19:14:09Z"
lastReleaseAt: "2026-10-24T07:48:52Z"
status: "newborn"
tags: ["needs_contributors", "release_machine"]
healthScore: 98
undervaluedScore: 29
maintainers: ["zuiho-kai", "Zssan12"]
openGraphImageUrl: "https://opengraph.githubassets.com/216146d3a7f86162cbfc63f3ae240e070ee7ad2d93042173dc4c060a6a7c1442/zuiho-kai/bothouse"
---

**English** · [中文](https://github.com/zuiho-kai/bothouse/blob/HEAD/README.zh-CN.md)

[Install](#install) · [Workflow](#workflow) · [Memory](#memory) · [Compare](#compare) · [Docs](#docs)

## Install

Download, open, and start in your browser. No chat bots to register, no keys to paste:

On first launch BotHouse asks where you want to use it. The default, "Use it right here", opens the built-in Channels page; Discord, Feishu and DSH are optional. The page finds the AI CLIs installed on your computer and adds them as channel members. Requirements: at least one AI CLI, and Node.js 22.5 or later.

If a member is retrying after a rate limit or a temporary outage, send `@member /stop` to cancel its retries for the current conversation. You can send a new message when you're ready.

Prefer the terminal? On macOS / Linux, install with one command, then run `bothouse`:

```sh
curl -fsSL https://raw.githubusercontent.com/zuiho-kai/bothouse/main/install.sh | sh
```
