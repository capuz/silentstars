---
repo: "ahmetegesel/contexture"
name: "contexture"
description: "A convention that keeps coding-agent work alive across context compactions."
readmeQualityOk: true
url: "https://github.com/ahmetegesel/contexture"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [66, 32]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-08-31T09:41:02Z"
lastCommitAt: "2026-12-29T11:29:59Z"
lastReleaseAt: "2026-12-08T16:09:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["ahmetegesel"]
openGraphImageUrl: "https://opengraph.githubassets.com/93968fd0f1ae999114e0e2e3fa7fbb05cbd5c7fefc599fb903214bd8e2e1dbe6/ahmetegesel/contexture"
---

# contexture

contexture is an AI workspace convention that lives inside your repository so coding agents keep exact working continuity across context compactions, session resets, and harness or model switches.

- **Never repeat yourself**: Context windows compact into lossy summaries and fresh chats start cold. contexture preserves the decisions, constraints, open work, and verification proof from earlier turns so your agent picks up right where you left off, even across different harnesses or models.
- **Built for agents, zero friction for you**: You talk to your coding agent naturally in plain English while the agent drives `ctx` under the hood. You never have to memorize CLI flags or maintain notes by hand, though power users can inspect, query, or script the record anytime.
- **Pluggable by design, lightweight out of the box**: Bring your own storage drivers (driver extensions are off until the storage move is reworked, and when reworked each ships as a driver package whose install moves your record into it), workflow rhythms, command output filters, or modules under one shared convention, or start immediately with the simple zero-dependency POSIX driver shipped by default.
