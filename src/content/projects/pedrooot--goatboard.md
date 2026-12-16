---
repo: "pedrooot/goatboard"
name: "goatboard"
description: "Local task board where Claude Code and Codex agents plan, build, review and secure your work: scanner findings become tasks, with a security gate and an audit log"
readmeQualityOk: true
url: "https://github.com/pedrooot/goatboard"
homepage: "https://goatboard.mintlify.site"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["ai-agents", "appsec", "claude-code", "codex", "devsecops", "mcp", "sarif", "security-tools", "task-board"]
stars: 6
forks: 0
openIssues: 5
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-09T21:55:34Z"
lastCommitAt: "2026-12-16T09:11:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 38
maintainers: ["pedrooot"]
openGraphImageUrl: "https://opengraph.githubassets.com/afbb88ba64e85102807b2a87ed3d24616019cbbf47f92c593ee4b79c413bc662/pedrooot/goatboard"
---

## Why

Running one coding agent is easy. Running several at once, on different tasks, without them stepping on each other,
spending without limit or waiting silently for an answer, is not. GoatBoard gives them a shared board:

- **Agents plan, build and review.** A *planner* assigns new tasks or splits them into subtasks with dependencies, a
  *dev* implements them, and a *reviewer* approves them or sends them back. Add your own agents for anything else.
- **They talk in threads.** Every task has a conversation. `@dev` wakes an agent up to answer; when an agent needs a
  decision it writes `@human` and the task lands in **Needs you**.
- **Each task gets its own git worktree** and `board/task-N` branch. Agents never push. If you want, the board opens a
  pull request when the task reaches review, and merges it when a reviewer agent approves it, after you say yes or
  once CI passes.
- **Scanner findings become work.** Import a report from your scanners and each finding becomes a task for the
  agents, and the next scan verifies the fix. See [For security work](#for-security-work).
- **You stay in control.** Agents start paused.
