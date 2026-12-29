---
repo: "LeoBernazzoli/co-op"
name: "co-op"
description: "Catch the merge conflict before your coding agent writes it. Plugin for teams on Claude Code, Codex and other coding agents, with a small relay your team runs."
readmeQualityOk: true
url: "https://github.com/LeoBernazzoli/co-op"
homepage: "https://leobernazzoli.github.io/co-op/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [58, 38]
topics: ["ai-agents", "claude-code", "claude-code-plugin", "coding-agents", "collaboration", "developer-tools", "git", "merge-conflicts", "agent-coordination", "agentic-coding"]
stars: 84
forks: 0
openIssues: 20
closedIssues: 240
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-15T14:48:38Z"
lastCommitAt: "2026-12-29T13:41:38Z"
lastReleaseAt: "2026-12-27T14:55:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 98
undervaluedScore: 40
maintainers: ["LeoBernazzoli"]
openGraphImageUrl: "https://opengraph.githubassets.com/bcad6d80b640b84d28165780d648517d77701d836a7ec0a24b752ae0df8ed547/LeoBernazzoli/co-op"
---

# co-op

**Catch the merge conflict before your coding agent writes it.**

Your coding agent cannot see what your teammate's agent is doing. Both change the same line, both finish, and git stops when you merge.

co-op tries that merge first, before your agent edits a file that a teammate is changing. If the two would clash, your agent is stopped once and sees the teammate's unfinished lines. It puts its change elsewhere, builds on theirs, or sends the same edit again: nothing is locked.

It is a free, open source plugin for Claude Code, for teams of two to five. Teammates on Codex (tried once) and [ten other agents](https://github.com/LeoBernazzoli/co-op/blob/HEAD/docs/guide.md#which-agent-does-what) (automated tests only) can join. One of you runs the small server that connects you. If it is down, your agent works as if co-op were not installed. Once a teammate has been away for 30 minutes, or their computer sleeps, your agent is told of their unfinished work but no longer stopped for it.
