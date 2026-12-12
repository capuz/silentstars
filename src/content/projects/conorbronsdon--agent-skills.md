---
repo: "conorbronsdon/agent-skills"
name: "agent-skills"
description: "Production-tested agent skills for Claude Code, Codex, Cursor, and OpenCode — session management, multi-session reconciliation, worktree recovery, PR review, and skill scaffolding. The proportionate-review leg of trust infrastructure for agents."
readmeQualityOk: true
url: "https://github.com/conorbronsdon/agent-skills"
homepage: "https://conorbronsdon.com/go/claude-code-skills"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["ai", "ai-tools", "claude-code", "developer-tools", "git-worktree", "productivity", "session-management", "skills"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-26T04:19:04Z"
lastCommitAt: "2026-12-12T18:42:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 91
undervaluedScore: 50
maintainers: ["conorbronsdon", "codex", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1192288351/e8191fca-7e12-4582-9595-cf5f415a68c1"
fundingLinks: ["GITHUB:https://github.com/conorbronsdon", "BUY_ME_A_COFFEE:https://buymeacoffee.com/conorbronsdon"]
---

# agent-skills

> **Maintenance mode.** This project is stable and receives security fixes. New features aren't planned, but issues and pull requests are still welcome.

Production-tested agent skills. Drop-in markdown files that teach a coding agent a specific workflow — Claude Code, Codex, Cursor, or OpenCode.

---

These are patterns I built for my own daily work and generalized for anyone to use. They work with Claude Code out of the box, install into Codex, Cursor, and OpenCode with one flag (see [Other agents](#other-agents)), and follow the [agentskills.io](https://agentskills.io) standard where applicable. The through-line is trust infrastructure for agents — mostly its proportionate-review leg: review scaled to what a mistake would cost, from a quick drift check after parallel sessions to a full adversarial multi-agent pass before a high-stakes merge.

[Skill tests and upstream drift checks](https://github.com/conorbronsdon/agent-skills/blob/HEAD/docs/drift.md) run on pull requests and weekly.
