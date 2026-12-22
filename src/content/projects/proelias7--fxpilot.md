---
repo: "proelias7/fxpilot"
name: "fxpilot"
description: "Ambiente de desenvolvimento FiveM para agentes de IA: MCP em Rust, supervisor do servidor, bridge Lua e interface Tauri"
readmeQualityOk: true
url: "https://github.com/proelias7/fxpilot"
language: "Rust"
languages: ["Rust"]
languagePcts: [73]
topics: ["ai-agents", "fivem", "mcp", "rust", "tauri"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-14T03:04:59Z"
lastCommitAt: "2026-12-22T10:39:18Z"
lastReleaseAt: "2026-12-22T10:41:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 39
maintainers: ["proelias7"]
openGraphImageUrl: "https://opengraph.githubassets.com/45e75e97c535163cda35b19f5eb7363ecfab7b93d16c077ff7ad37e0c7fae4e3/proelias7/fxpilot"
---

# fxpilot

Local FiveM development environment for working with AI agents. It starts the database, FXServer and client, gathers the logs, and gives the agent an MCP to drive the game and the NUIs without using your keyboard, mouse or window focus.

**Website:** https://proelias7.github.io/fxpilot/

For local development only. The bridge runs arbitrary Lua on the server and the client.

## Parts

| Part | Where | What it does |
|---|---|---|
| Core | `src/` (Rust) | One binary with three modes: `mcp`, `daemon` and `install` |
| Bridge | `bridge/agent_bridge/` (Lua) | Resource that runs the actions in the game; embedded in the binary |
| Interface | `ui/` (Tauri + React) | Window with process state, logs and the docked game |
