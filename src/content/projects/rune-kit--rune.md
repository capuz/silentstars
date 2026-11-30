---
repo: "Rune-kit/rune"
name: "rune"
description: "Less skills. Deeper connections. 67-skill engineering mesh for AI coding agents — TDD-first workflows, security gates and project memory. Native in Claude Code, Codex, Cursor, Grok Build and Gemini CLI; works in any Agent Skills runtime. MIT."
readmeQualityOk: true
url: "https://github.com/Rune-kit/rune"
homepage: "https://rune-kit.github.io/rune"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
topics: ["claude-code", "orchestration", "skills", "tdd", "workflow", "agent-skills", "agentic-coding", "ai-agents", "ai-coding-assistant", "claude-code-plugin"]
stars: 96
forks: 27
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-02-24T05:30:26Z"
lastCommitAt: "2026-11-30T15:18:41Z"
lastReleaseAt: "2026-03-30T08:30:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 39
maintainers: ["nhadaututtheky"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4867abd4702b3cc1883ee1c23f455889ac66ef6bc31f429be11a2c677d8c280/Rune-kit/rune"
---

A disciplined, interconnected skill mesh for AI coding agents.<br>
  67 skills · 248 connections · 46 signals · 16 platforms · MIT

```bash
npx skills add rune-kit/rune
```

## Why Rune?

Most skill collections are either **hundreds of isolated prompts** that never talk to each other, or **rigid pipelines** where one failed step stops everything.

Rune is a **mesh** — 67 skills with 248 connections + 46 signals across a 5-layer architecture. Every declared outbound call is acknowledged by its target, so workflows route around failure instead of stalling.

```
Pipeline:  A → B → C → D         (B fails = stuck)
Mesh:      A ↔ B ↔ C             (B fails = A reaches C via D→E)
           ↕       ↕
           D ↔ E ↔ F
```

Rune doesn't make your model smarter — it already knows how to code. Rune makes it **disciplined**: TDD by default, quality gates before commit, evidence before "done", and memory across sessions. The more complex the task, the bigger the gap.
