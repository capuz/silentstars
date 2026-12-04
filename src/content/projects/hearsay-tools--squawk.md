---
repo: "hearsay-tools/squawk"
name: "squawk"
description: "Squawk is a parallel coding agents orchestrator. Type a task, pick a workflow and an agent —  Claude Code, Codex or OpenCode, or a mix of them per step — and watch it work live: steps, tool calls ... or: fire and forget, PR will land and issue will be fixed. Run ot locally (Linux, Mac, WSL2) or on VPS!"
readmeQualityOk: true
url: "https://github.com/hearsay-tools/squawk"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 12
forks: 1
openIssues: 134
closedIssues: 2276
watchers: 0
contributors: 16
recentReleases: 3
createdAt: "2026-08-31T18:53:59Z"
lastCommitAt: "2026-12-04T19:52:42Z"
lastReleaseAt: "2026-09-06T18:20:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 56
maintainers: ["wjarka", "cezarion-release[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d4c79df31b0e123c75ca32f8c7f710c19e652aaa5b6118046eb281269e21f8a0/hearsay-tools/squawk"
---

# Squawk

**Run and orchestrate parallel AI coding agents from one local cockpit.**

Queue tasks across your repositories, run each agent in its own git worktree, watch every tool call and diff live in the browser, and land changes on your terms. Works with **Claude Code, Codex, and Antigravity** (plus experimental **OpenCode, pi, and OMP**) using your existing CLI logins and `gh` auth. No Squawk account, no cloud backend, and no external database.

[Quick start](#quick-start) · [A look inside](#a-look-inside) · [Why Squawk](#why-squawk) · [The important pieces](#the-important-pieces) · [Supported agents](#supported-coding-agents) · [Cockpit tour](#cockpit-tour) · [Server & mobile](#hosting-on-a-server-and-using-your-phone) · [CLI, MCP & plugins](#terminal-cli-mcp-and-plugins) · [Docs](#documentation)

---

```bash
cd your-repo
npx -p @hearsay-tools/squawk hsq   # opens the cockpit at http://localhost:4321
```

That is the entire setup. Squawk discovers the agent CLIs you already use, reads GitHub through your `gh` login, and keeps all local state in `.ai/squawk/` (embedded SQLite `runs.db`, append-only NDJSON event logs, and Markdown handoff journals).

---
