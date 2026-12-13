---
repo: "john-ezra/lithium"
name: "lithium"
description: "Null Code: a daemon and terminal interface that run coding agents across one person's machines"
readmeQualityOk: true
url: "https://github.com/john-ezra/lithium"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-25T21:40:54Z"
lastCommitAt: "2026-12-13T19:21:34Z"
lastReleaseAt: "2026-12-01T05:39:57Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 59
maintainers: ["john-ezra"]
openGraphImageUrl: "https://opengraph.githubassets.com/63fdbb4e7ed8e1def83a151f55911c39c64950ab43e83017156a6f22836b1697/john-ezra/lithium"
---

# Lithium

Lithium runs coding agents on your own machines and shows them in a terminal interface. It works with Claude Code, Codex, and Antigravity, through the programs you already have installed and signed in to.

Lithium has no account of its own and sends no analytics or usage data to anyone.

## What it does

- Keeps every conversation with an agent as a thread, grouped by project. Threads run side by side, and they keep running after you close the interface.
- Shows how long the agent has been working and the latest reasoning summary its provider shares.
- Hands work to a fresh thread in the same folder with a briefing you can edit before sending.
- Keeps unfinished messages with their threads, including new threads in the project list, until you close the interface.
- Gives a thread a Git worktree of its own when you ask, so two agents can work in one repository without touching each other's files.
- Runs a project's setup command in each new worktree, such as installing its dependencies, before the agent starts if you ask it to wait.
