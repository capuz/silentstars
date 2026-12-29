---
repo: "Tripstack-Corp/spyc"
name: "spyc"
description: "A terminal workspace for coding agents, built around a file commander you share"
readmeQualityOk: true
url: "https://github.com/Tripstack-Corp/spyc"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["ai-agent", "claude-code", "cli", "crossterm", "developer-tools", "file-commander", "file-manager", "mcp", "ratatui", "rust"]
stars: 24
forks: 4
openIssues: 313
closedIssues: 762
watchers: 1
contributors: 4
recentReleases: 5
createdAt: "2026-05-14T19:38:39Z"
lastCommitAt: "2026-12-29T13:49:20Z"
lastReleaseAt: "2026-11-09T21:31:09Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 51
maintainers: ["DerekMarshall", "dependabot[bot]", "jay23606"]
openGraphImageUrl: "https://opengraph.githubassets.com/022e409d7c2839749253fee131fd61da02e01a6763a65b8e171911ca892b4dc1/Tripstack-Corp/spyc"
discussionCount: 1
---

A terminal workspace for coding agents, built around a file commander you share.

  Keyboard-driven · MCP-native · Rust · macOS 13+ and Linux

---

## Why spyc

A coding agent in a terminal is a chat window: you describe your files to it, paste paths back and forth, and lose track of what it's looking at. When you run several, you lose track of which one needs you.

spyc puts your agents and builds beside a keyboard-driven file manager, and lets the agents see what you see:

- **They see your working set.** Over a local MCP connection an agent asks spyc what the cursor is on, which files you picked, what's staged, which worktree it's in. Pick three files and ask about them; no pasting. When it names a file, `gf` takes you there.
- **They keep running.** Each tab runs in a small process of its own. Detach with `^d`, lose the SSH connection, or let spyc crash, and your agents carry on: `spyc attach` or `spyc -r` brings them back. If the host hasn't noticed a dropped connection yet, use `spyc attach -d`.
- **You see which one needs you.** Each tab has a dot that turns red the moment its agent is waiting on you, with a desktop notification, across every project you have open.
