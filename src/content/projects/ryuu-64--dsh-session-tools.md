---
repo: "Ryuu-64/dsh-session-tools"
name: "dsh-session-tools"
description: "A session tools plugin for DeepSeek Harness that starts new sessions, sends messages across sessions, and retrieves the reply for each task by its receipt. Session Tools for DeepSeek Harness to start sessions, send cross-session messages, and collect the reply for each task."
originalDescription: "DeepSeek Harness 会话工具插件。新建会话、跨会话发消息，按回执取回对应回复。 Session Tools for DeepSeek Harness to start sessions, send cross-session messages, and collect the reply for each task."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Ryuu-64/dsh-session-tools"
homepage: "https://www.ryuu64.top/dsh/en/dsh-session-tools/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-tools", "deepseek-harness", "dsh", "dsh-plugin", "sessions", "dsh-category-session"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 9
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-09-20T10:31:22Z"
lastCommitAt: "2026-12-16T02:10:43Z"
lastReleaseAt: "2026-12-14T15:23:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 70
maintainers: ["Ryuu-64", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/71c5d15cfbee443c2771630edf332daa83c19e304126c853657ec73ad0cdd46c/Ryuu-64/dsh-session-tools"
---

# @ryuu-64/dsh-session-tools · Session Tools plugin for DeepSeek Harness

English | [简体中文](https://github.com/Ryuu-64/dsh-session-tools/blob/main/docs/README.zh-CN.md)

npm: [@ryuu-64/dsh-session-tools](https://www.npmjs.com/package/@ryuu-64/dsh-session-tools) · Maintained by [Ryuu-64](https://github.com/Ryuu-64) · [Screenshots and overview](https://www.ryuu64.top/dsh/en/dsh-session-tools/)

Session Tools is a plugin for [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness). It lets the AI start sessions, send messages across sessions, and bring the reply for a specific task back to your chat. You can also run tasks in parallel and collect replies as they arrive.

| Tool | What it does |
| --- | --- |
| `session_create` | Start a session and optionally send its first task. |
| `session_send` | Send a message or follow-up to an existing session and get a receipt. |
| `session_wait` | Use the receipt to get the reply for that task, or wait on several receipts together. |

In the receiving session, open the **Session** sidebar tab to see who created it and which sessions sent follow-up messages. Click a source to open it.
