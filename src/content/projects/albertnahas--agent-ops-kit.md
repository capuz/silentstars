---
repo: "albertnahas/agent-ops-kit"
name: "agent-ops-kit"
description: "Run one scheduled Claude Code loop safely: a charter with a graded merge policy, an independent PR grader, a guard hook, outcome checks and a heartbeat. /new-loop sets one up from a few questions."
readmeQualityOk: true
url: "https://github.com/albertnahas/agent-ops-kit"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [54, 46]
topics: ["agentic-engineering", "ai-agents", "claude-code", "code-review", "devops"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-11-01T11:52:46Z"
lastCommitAt: "2026-11-30T12:40:19Z"
lastReleaseAt: "2026-11-22T08:39:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 43
maintainers: ["albertnahas", "albertonahas92"]
openGraphImageUrl: "https://opengraph.githubassets.com/79647ffe15fa5e6588cc2756b7a2459ba30fd56c04e27a0384177145d6858b20/albertnahas/agent-ops-kit"
---

# agent-ops-kit

The setup I use to run a live product on a night shift of Claude Code agents while I work my day job. They answer support tickets, fix the bugs behind them, open PRs, grade them and merge them. I see only what a revert can't undo.

On [OpenWhen](https://www.openwhen.cards), a product I built and run alone, 286 PRs have merged since July 2026 (as of 22 Nov). The loops opened 172 of them, 78 of which are daily reports. The rest came from Claude Code sessions I directed and a few dependency bots. No loop PR has been reverted. The one revert on main since July undid a pricing change I pushed myself.

Running more than one loop? [agent-ops-factory](https://github.com/albertnahas/agent-ops-factory) builds on this kit with a playbook, a loop planner and one dashboard for every loop.
