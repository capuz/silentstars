---
repo: "sumant1122/agentlog"
name: "agentlog"
description: "Zero-config local flight recorder for AI coding agents. Auto-discovers Claude Code, Codex, and Antigravity sessions into a live UI with loop detection, hotspots, and plain JSONL logs."
readmeQualityOk: true
url: "https://github.com/sumant1122/agentlog"
language: "Go"
languages: ["Go"]
languagePcts: [82]
topics: ["ai-agents", "jsonl", "observability", "claude-code", "codex", "coding-agents", "devtools", "flight-recorder", "golang", "local-first"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-13T18:10:38Z"
lastCommitAt: "2026-12-22T12:50:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 28
maintainers: ["sumant1122"]
openGraphImageUrl: "https://opengraph.githubassets.com/473e99882c62f76f446d6e90493751be6d2c40609a308c7f33d959d4487f75f5/sumant1122/agentlog"
---

# AgentLog

**Zero-config local flight recorder for AI coding agents.**

Run one Go binary. Immediately see every **Claude Code**, **Codex CLI**, and **Antigravity** session running on your machine—with live timelines, loop detection, hotspots, trace trees, and plain `.jsonl` logs.

> No hooks. No agent restarts. No cloud account. No database.

---

## The Problem

AI coding agents run dozens of tool calls, edits, and shell commands in the background. When one gets stuck repeating a failing test, burns through steps, or breaks something across sessions, your choices are usually:

- Scroll through messy terminal output, or
- Ship every prompt and tool call to a third-party SaaS observability dashboard.

**AgentLog takes a simpler approach:** watch the session logs your agents *already* write to disk, normalize them into a single append-only `.jsonl` black box, and give you instant local visibility in your browser.

---

## 30-Second Quickstart

```bash
git clone https://github.com/sumant1122/agentlog.git
cd agentlog
go run ./cmd/server -port 8080 -data ./data
```

Open **http://localhost:8080/ui** and select the **`agents`** topic.
