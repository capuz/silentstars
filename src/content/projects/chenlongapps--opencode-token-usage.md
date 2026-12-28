---
repo: "chenlongapps/opencode-token-usage"
name: "opencode-token-usage"
description: "OpenCode 2 plugin for session-tree token usage, context window monitoring, estimated costs, and performance metrics (TPS, TTFT, run time)."
readmeQualityOk: true
url: "https://github.com/chenlongapps/opencode-token-usage"
homepage: "https://www.npmjs.com/package/@chenlongapps/opencode-token-usage"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["context-window", "opencode", "opencode-plugin", "token-usage", "tps", "ttft", "cost-tracking", "llm", "subagents", "terminal-ui"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-19T15:19:25Z"
lastCommitAt: "2026-12-28T07:59:38Z"
lastReleaseAt: "2026-09-23T12:47:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 54
maintainers: ["github-actions[bot]", "chenlongapps"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1377307113/5a3ad737-c718-40b7-a851-d5a18a869969"
---

### Installation

Requires **OpenCode 2.x (2.5.0+)** and **Node.js 22+**. See [Compatibility](#compatibility) for verified host versions and the OpenTUI engine caveat.

```bash
opencode plugin add @chenlongapps/opencode-token-usage@latest
```

### Overview

**opencode-token-usage** is a community plugin that brings token usage, context window occupancy, estimated cost and performance metrics into OpenCode 2's terminal interface.

Use it to see how many tokens a session and its subagents consume, how full the current context window is, and how estimated costs are distributed across models—without leaving your conversation.
