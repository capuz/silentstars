---
repo: "endlessblink/master-plan"
name: "master-plan"
description: "AI-native task management for Claude Code. Track tasks in MASTER_PLAN.md — pick, save, ship."
readmeQualityOk: true
url: "https://github.com/endlessblink/master-plan"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-skills", "ai-workflow", "claude-code", "claude-code-plugin", "master-plan", "productivity", "task-management"]
stars: 26
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-23T17:57:58Z"
lastCommitAt: "2026-11-30T11:52:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 17
maintainers: ["endlessblink"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9940fa0e8e8b824b89b804c1b1261d040c86edb34979d245e4bb5654174e8b2/endlessblink/master-plan"
---

# master-plan

AI-native task management (`MASTER_PLAN.md`) **and** a zero-dependency multi-agent coordination board for **Claude Code**, **OpenAI Codex**, and **Antigravity**.

```
/master-plan:task → /master-plan:next → /master-plan:board (claim & notes) → /master-plan:save → /master-plan:done
```

## Two-Layer Architecture

`master-plan` separates **human-readable task state** from **high-frequency agent coordination** so parallel agents never create merge conflicts on `MASTER_PLAN.md`:

| Layer | Where it lives | What it holds |
| --- | --- | --- |
| **Task Plan (`MASTER_PLAN.md`)** | Inside your git repository (`MASTER_PLAN.md` or `docs/MASTER_PLAN.md`) | Stable task backlog, priorities (`P0`–`P3`), statuses, and readable titles for humans, git history, and dashboards. |
| **Live Coordination Board (`board/`)** | Per-repo SQLite DB in `~/.local/share/master-plan/boards/` (never inside `.git`) | Worktree/branch claims, session ownership, cross-agent notes, drift notices, safe branch joining, and unsaved-work recovery snapshots. |

---
