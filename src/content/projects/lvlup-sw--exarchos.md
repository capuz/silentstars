---
repo: "lvlup-sw/exarchos"
name: "exarchos"
description: "A local, event-sourced governance engine for coding tasks."
readmeQualityOk: true
url: "https://github.com/lvlup-sw/exarchos"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 19
forks: 0
openIssues: 29
closedIssues: 915
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-01-05T05:08:38Z"
lastCommitAt: "2026-11-30T19:06:28Z"
lastReleaseAt: "2026-03-07T07:49:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 58
maintainers: ["rsalus", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/024e8ee44c0a0786bdb6c839d21475e9d3f2fa1d2bff4e61efb4dcd7eb9dfbc8/lvlup-sw/exarchos"
---

**Your agents forget. Exarchos doesn't.**<br>
  Persistent SDLC state for any AI coding agent. It survives `/clear`, auto-compaction, and a blown context window.<br>
  First-class with Claude Code, Codex, Cursor, OpenCode, and Copilot; works with any agent that can run a CLI.

  [Install](#install) · [What's different](#whats-different) · [What you get](#what-you-get) · [Architecture](#agent-first-architecture) · [Docs](https://lvlup-sw.github.io/exarchos/)

---

> A local, event-sourced governance engine for coding tasks.

## You already manage this by hand

A `plan.md` per feature. `CLAUDE.md` rewritten between sessions. Summaries scrawled before `/clear` so the next session has something to start from. Phases enforced by you, reminding the agent. It works. It's also manual, and one long context window away from the agent ignoring all of it.

## Survives `/clear`

Come back to any suspended workflow with `/rehydrate`.
