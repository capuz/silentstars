---
repo: "matrix7095/owlgate"
name: "owlgate"
description: "Multi-agent plan review, pre-push code review and overnight delegation for coding agents in Orca, within each project's stated scope. Route reviews across Codex, Claude Code and Antigravity. 方案审核、代码审查与智能托管，守住项目定位。"
readmeQualityOk: true
url: "https://github.com/matrix7095/owlgate"
homepage: "https://matrix7095.github.io/owlgate/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["ai-agents", "code-review", "git-hooks", "orca", "typescript", "orca-plugin", "agent-skills", "coding-agents", "multi-agent", "plan-review"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T23:28:56Z"
lastCommitAt: "2026-12-21T11:00:45Z"
lastReleaseAt: "2026-12-07T15:03:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 56
maintainers: ["matrix7095"]
openGraphImageUrl: "https://opengraph.githubassets.com/35db4a8e4221a593a40a406e1d69a5322dbc0286ab67fe5a58458df452317590/matrix7095/owlgate"
---

# <img src="https://raw.githubusercontent.com/matrix7095/owlgate/HEAD/assets/icon.png" alt="" width="44" height="44"> OwlGate

> [中文文档](https://github.com/matrix7095/owlgate/blob/HEAD/README.zh-CN.md)

**Review plans before coding. Check commits before push. Keep routine decisions moving overnight.**

OwlGate is the decision gate between your coding agents and you. In Orca, the agents you already run (Claude Code, Codex, Antigravity) check each other's plans and commits, and only owner-level decisions come to you.

A reviewer catches a missing host ID in a cache key, the author fixes it, and a second review verifies the fix:

| | What it does | Start with |
| --- | --- | --- |
| **Plan review** | Finds gaps before any code is written | `owlgate oracle plan plan.md` |
| **Code review** | Another agent checks each commit before push | `owlgate review` |
| **Overnight delegation** | Routine choices proceed within limits you set | `owlgate presence status` |

Delegation covers only the repository and the hours you grant, then stops; high-risk decisions still wait for you:

## Quick Start

Needs Node.js 24+ and Orca 1.4.292+ with a coding agent.
