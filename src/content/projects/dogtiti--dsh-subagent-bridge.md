---
repo: "Dogtiti/dsh-subagent-bridge"
name: "dsh-subagent-bridge"
description: "Subagent-shaped bridge between Codex and DeepSeek Harness: Codex spawns DSH workers over a loopback MCP endpoint and gets final answers back; DSH agents can dispatch to Codex in return."
readmeQualityOk: true
url: "https://github.com/Dogtiti/dsh-subagent-bridge"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [57, 40]
topics: ["codex", "deepseek-harness", "dsh-plugin", "mcp", "subagent"]
stars: 13
forks: 2
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-10-22T14:13:32Z"
lastCommitAt: "2026-12-19T16:46:59Z"
lastReleaseAt: "2026-12-19T12:50:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 48
maintainers: ["Dogtiti", "Amzp"]
openGraphImageUrl: "https://opengraph.githubassets.com/683469091852ed7be9d1324921e39d30c07a2b4f0293e2fa408c9d8a18b5b18c/Dogtiti/dsh-subagent-bridge"
---

# dsh-subagent-bridge

> Delegate tasks to DeepSeek Harness from Codex, Claude Code or another MCP client. Track progress and review the results.

[中文说明](https://github.com/Dogtiti/dsh-subagent-bridge/blob/HEAD/README.zh-CN.md)

**[Version 1.1.0](https://www.npmjs.com/package/dsh-subagent-bridge/v/1.1.0)** adds **Collaboration** to the DSH sidebar. Replay handoffs, review task results, assign models and track usage. [Upgrade notes](#upgrade-notes)

The plugin runs inside the Harness host and exposes a loopback MCP endpoint. It uses the host’s session, model and workspace services without reading DSH credentials.

## Orchestration mode

Codex plans the work and reviews the results. DSH runs the tasks on the models you choose.
