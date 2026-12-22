---
repo: "hearsay-tools/squawk"
name: "squawk"
description: "Squawk is a parallel coding agents orchestrator. Type a task, pick a workflow and an agent —  Claude Code, Codex or OpenCode, or a mix of them per step — and watch it work live: steps, tool calls ... or: fire and forget, PR will land and issue will be fixed. Run ot locally (Linux, Mac, WSL2) or on VPS!"
readmeQualityOk: true
url: "https://github.com/hearsay-tools/squawk"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 29
forks: 1
openIssues: 110
closedIssues: 2653
watchers: 0
contributors: 16
recentReleases: 0
createdAt: "2026-08-31T18:53:59Z"
lastCommitAt: "2026-12-22T12:46:15Z"
lastReleaseAt: "2026-09-06T18:20:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 41
maintainers: ["wjarka", "cezarion-release[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d6b91af53a3e20df9f4d29a5958fac6ab3926b840263bb07750e19803b6c7f1/hearsay-tools/squawk"
---

# Squawk

**Run and orchestrate parallel AI coding agents from one local cockpit.**

Queue tasks across your repositories, run agents in separate Git worktrees by default, watch every tool call and diff live in the browser, and land changes on your terms. Works with **Claude Code, Codex, and Antigravity** (plus experimental **OpenCode, pi, and OMP**) using your existing CLI logins and `gh` auth. No Squawk account, no cloud backend, and no external database.

[Quick start](#quick-start) · [A look inside](#a-look-inside) · [Why Squawk](#why-squawk) · [The important pieces](#the-important-pieces) · [Supported agents](#supported-coding-agents) · [Cockpit tour](#cockpit-tour) · [Server & mobile](#hosting-on-a-server-and-using-your-phone) · [CLI, MCP & plugins](#terminal-cli-mcp-and-plugins) · [Docs](#documentation)

---

```bash
cd your-repo
npx -p @hearsay-tools/squawk hsq   # opens the cockpit at http://localhost:4321
```

That is the entire setup. Squawk discovers the agent CLIs you already use, reads GitHub through your `gh` login, and keeps project state in `.ai/squawk/` (embedded SQLite `runs.db`, append-only NDJSON event logs, and Markdown handoff journals).

---
