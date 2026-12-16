---
repo: "merlinh0/agent-bridge"
name: "agent-bridge"
description: "MCP server to orchestrate parallel AI coding agents (omp, Claude Code, any model) in Tern terminal tabs and git worktrees, from Claude Desktop or Claude Code."
readmeQualityOk: true
url: "https://github.com/merlinh0/agent-bridge"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["agent-orchestration", "ai-agents", "ai-coding", "anthropic", "claude", "claude-code", "claude-desktop", "coding-agent", "developer-tools", "git-worktree"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-12T20:53:38Z"
lastCommitAt: "2026-12-16T14:45:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 40
maintainers: ["merlinh0"]
openGraphImageUrl: "https://opengraph.githubassets.com/69ff469456f4d0197a3591bf61e2bdee51552d80a7b89e7080efa1cbce561990/merlinh0/agent-bridge"
---

# agent-bridge — orchestrate parallel AI coding agents from Claude (MCP server)

**agent-bridge** is an MCP server that turns a Claude conversation (Claude Desktop or Claude Code) into an **orchestrator for parallel AI coding agents**. Each agent runs in its own [Tern](https://docs.stencil.so/tern) terminal tab, in its own **isolated copy of the repository** ([ovnfs](https://github.com/stencil-hq/ovnfs) checkout or git worktree) and branch. Agents can use **any model available on your machine** through [omp (oh-my-pi)](https://github.com/can1357/oh-my-pi), or run as Claude Code.

The orchestrator plans the work, starts the agents, follows their progress, reads their reports and diffs, and sends corrections. You don't copy-paste anything between the two.

[Français](https://github.com/merlinh0/agent-bridge/blob/HEAD/README.fr.md)
