---
repo: "kitepon/aiterm-mcp"
name: "aiterm-mcp"
description: "One persistent MCP terminal your AI drives — and launches other coding agents (Codex/Grok/Composer) into. SSH, containers, and REPLs nest as text you send in. tmux-backed, token-reduced reads, headless over MCP."
readmeQualityOk: true
url: "https://github.com/kitepon/aiterm-mcp"
homepage: "https://www.npmjs.com/package/aiterm-mcp"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [52, 46]
topics: ["ai-agent", "claude", "cli", "llm", "mcp", "model-context-protocol", "nodejs", "pty", "ssh", "terminal"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-01T05:48:18Z"
lastCommitAt: "2026-12-08T13:44:25Z"
lastReleaseAt: "2026-07-07T09:59:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 51
maintainers: ["quolu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1255725671/301423f6-082c-4fa3-94ae-91e501fd6c2d"
discussionCount: 0
---

> **From any MCP client, launch Claude Code, Codex CLI, Grok CLI, Cursor Agent CLI, or Antigravity CLI through one harness API inside a persistent interactive TUI.**

# Aiterm

> *(日本語: [README.ja.md](https://github.com/kitepon/aiterm-mcp/blob/HEAD/README.ja.md))*

> **Let your AI orchestrate other AIs.** One `agent_launch` call selects the execution harness separately from its model and hands you a persistent session to drive. Cursor can run GPT, Claude, or Grok while Cursor still owns the session, hooks, and transcript.
>
> **What it is:** one persistent MCP terminal your AI drives — and can launch other coding agents into. `ssh`, `docker exec`, a REPL, or another agent's TUI all nest inside that one terminal as just text you send in. The mechanism is deliberately plain — your MCP client drives the other agent's terminal turn by turn: no hidden protocol, no separate aiterm-owned shared-memory layer, no autonomous negotiation. Launched agents still read the normal project and harness memory/configuration that a direct CLI launch would use.
