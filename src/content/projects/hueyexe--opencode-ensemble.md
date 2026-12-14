---
repo: "hueyexe/opencode-ensemble"
name: "opencode-ensemble"
description: "Agent teams for OpenCode. Run multiple agents in parallel with messaging, shared tasks, and coordinated execution."
readmeQualityOk: true
url: "https://github.com/hueyexe/opencode-ensemble"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["agent-teams", "multi-agent", "opencode", "plugin", "typescript"]
stars: 281
forks: 49
openIssues: 2
closedIssues: 29
watchers: 0
contributors: 15
recentReleases: 0
createdAt: "2026-03-16T10:21:29Z"
lastCommitAt: "2026-12-14T10:04:57Z"
lastReleaseAt: "2026-03-23T09:04:45Z"
status: "thriving"
tags: []
healthScore: 93
undervaluedScore: 33
maintainers: ["hueyexe", "WikiSteve", "Andrii-Hladkyi-Masedko"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1183151083/bee1acae-0fb4-4102-b067-2f7145e79c28"
---

# OpenCode Ensemble

Run parallel AI agents in OpenCode. Each agent gets its own session, context window, and task. They coordinate through messaging and a shared task board.

Built on the public OpenCode SDKs — no OpenCode internals. Runtime dependencies are the three OpenCode SDK packages (`@opencode-ai/sdk`, `@opencode-ai/plugin`, `@opencode/plugin`). The bundled TUI companion additionally uses SolidJS and OpenTUI, provided by the OpenCode host and declared as peer dependencies.

## Quick Start

Install the plugin and you're done:

```sh
opencode plugin add @hueyexe/opencode-ensemble@latest
```

Then restart OpenCode and ask it to do something that benefits from parallel work. The agent handles the rest. See [Install](#install) for worktree permissions and other options.

## What actually happens

You ask the agent to do something complex. It creates a team, spawns teammates, and they work in parallel. Each teammate runs in its own OpenCode session with a fresh context window.

A realistic development-team interaction:
