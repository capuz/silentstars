---
repo: "BeppeTemp/cartographer"
name: "cartographer"
description: "A shared, git-backed wiki your team's AI agents maintain but can't break — Claude Code, Codex, OpenCode and any MCP client."
readmeQualityOk: true
url: "https://github.com/BeppeTemp/cartographer"
homepage: "https://beppetemp.github.io/cartographer/"
language: "Go"
languages: ["Go"]
languagePcts: [87]
topics: ["go", "knowledge-base", "llm-agents", "mcp", "agent-memory", "ai-agents", "claude-code", "codex", "knowledge-graph", "mcp-server"]
stars: 75
forks: 14
openIssues: 4
closedIssues: 1328
watchers: 2
contributors: 10
recentReleases: 0
createdAt: "2026-07-18T04:26:48Z"
lastCommitAt: "2026-12-17T21:59:14Z"
lastReleaseAt: "2026-08-17T13:31:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 38
maintainers: ["BeppeTemp", "elmassao"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1304594889/c6b3544f-e785-419b-af24-8473a8641f94"
---

What a colleague's agent works out on Monday, yours already knows on Tuesday — even on another client.<br>
  Cartographer is the platform: <b>Meridian</b> (server), <b>Compass</b> (client), <b>Atlas</b> (web UI) and <b>Surveyor</b> (maintenance agent), one Go binary, git underneath.<br>
  Claude Code, Codex, OpenCode, Kiro, Antigravity, Crush, Copilot, Pi, Cline and [any MCP client](https://github.com/BeppeTemp/cartographer/blob/HEAD/docs/mcp-clients.md).

## Why

AI agents start every session from zero, and on a team every colleague's agent starts from its own
zero: what one learns stays on that person's machine, in that client. The usual fixes each solve
a third of the problem:

- **RAG** retrieves, but nothing accumulates — the agent never gets to write down what it learned.
- **A folder of Markdown** the agent edits freely ends in broken links, lost history and silent
  corruption.
- **Skills, subagents and instructions** get hand-copied into `.claude/`, `.codex/`, `.kiro/`…
  and drift apart on every machine.
