---
repo: "dineshvg/agent-board"
name: "agent-board"
description: "Local coordination hub for coding agents: resource locks, shared tasks and messages over CLI and MCP, with a web console. Python standard library and SQLite."
readmeQualityOk: true
url: "https://github.com/dineshvg/agent-board"
homepage: "https://dineshvg-agent-board.pages.dev/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent-framework", "agent-orchestration", "agentic-ai", "agentic-workflow", "mcp-server", "mcp-servers", "mcp-tools"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-23T13:53:16Z"
lastCommitAt: "2026-12-29T11:59:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 32
maintainers: ["dineshvg"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f56d30cafa4545c157cf9fbc59a460d5971a63fbf4c1509bd74a6eec2b28864/dineshvg/agent-board"
---

# Agent Board

Zero-dependency local coordination hub for multi-agent workflows (SQLite + CLI + stdio/HTTP MCP + Google Cloud-styled web console).

**Website:** https://dineshvg-agent-board.pages.dev/

## Components

- `store.py`: SQLite DB (`board.db`, WAL mode + `BEGIN IMMEDIATE` atomic locks/claims, TTL expiry, per-agent broadcast read tracking, project scoping, MCP client telemetry) + `events.jsonl` mirror.
- `web_server.py`: Web console UI (`/`), JSON REST API (`/api/*`), and HTTP MCP endpoint (`POST /mcp`).
- `history.py`: background runs, activity counts and the archive. See [runs, activity and archive](https://github.com/dineshvg/agent-board/blob/HEAD/docs/console.md).
- `mcp_core.py`: Shared JSON-RPC 2.0 MCP tool definitions and dispatcher.
- `mcp_server.py`: Stdio MCP server — talks directly to `board.db`, or forwards to `AGENT_BOARD_URL/mcp` when Docker/HTTP is running.
- `board.py`: CLI wrapper for quick shell use. With `AGENT_BOARD_URL` set it uses that server.
- `hooks/`: connects Claude Code, Antigravity, OpenCode, Codex and GitHub Copilot CLI, so agents hand work over at their usage limit and hear about updates.
