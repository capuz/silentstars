---
repo: "Sma1lboy/rove"
name: "rove"
description: "All your coding agents, in one place. Claude Code, Codex, Copilot and more, side by side in your terminal."
readmeQualityOk: true
url: "https://github.com/Sma1lboy/rove"
homepage: "https://rove.run"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["agentic-ai", "ai", "ai-agents", "ai-coding-assistant", "anthropic", "bun", "claude-code", "cli", "coding-agent", "developer-tools"]
stars: 201
forks: 14
openIssues: 0
closedIssues: 88
watchers: 1
contributors: 15
recentReleases: 0
createdAt: "2026-05-09T10:03:04Z"
lastCommitAt: "2026-12-16T00:59:42Z"
lastReleaseAt: "2026-05-11T03:02:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 33
maintainers: ["Sma1lboy", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1233749549/2e60aeae-dece-41c4-8918-b6b08af91583"
discussionCount: 16
---

# Rove: one workspace for every coding agent

Rove is an agentic development environment (ADE) for your terminal. [Claude Code](https://claude.com/claude-code), [Codex](https://github.com/openai/codex), [Copilot](https://github.com/github/copilot-cli) and [a dozen more](https://github.com/Sma1lboy/rove/blob/HEAD/docs/ENGINES.md) work side by side in one window, each task in its own git worktree and branch, and they keep running when you disconnect.

## Quick start

```bash
curl -fsSL https://rove.run/install.sh | sh
cd your-repo
rove
```

Press `n` to create your first task. You need git and at least one agent CLI on `PATH`. The script covers macOS, Linux and WSL; for npm, bun, npx and native Windows see [Install](#install).
