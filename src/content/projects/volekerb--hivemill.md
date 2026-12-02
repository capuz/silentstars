---
repo: "volekerb/hivemill"
name: "hivemill"
description: "A self-hosted software factory of Claude Code agents with review, QA and a judge merge gate."
readmeQualityOk: true
url: "https://github.com/volekerb/hivemill"
homepage: "https://hivemill.dev"
language: "Go"
languages: ["Go", "Python"]
languagePcts: [55, 39]
topics: ["agent-orchestration", "agentic-workflow", "ai-agents", "automation", "claude", "claude-code", "cli", "code-review", "developer-tools", "llm"]
stars: 43
forks: 7
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-10-28T10:44:32Z"
lastCommitAt: "2026-12-02T09:30:53Z"
lastReleaseAt: "2026-11-17T11:43:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 48
maintainers: ["volekerb"]
openGraphImageUrl: "https://opengraph.githubassets.com/0a5a2a29b286129105c0599a0fe829569ae4712300890c6aaaaa37f78f1f85bb/volekerb/hivemill"
discussionCount: 0
---

https://github.com/user-attachments/assets/dfec91f4-de05-4592-aaec-3662ce674c4a

## Where you run and watch it

| Profile | Supervision | Backup | Notes |
|---|---|---|---|
| Laptop | a launchd agent or a terminal running `hivemill daemon` | built-in snapshots, optionally copied to an external disk | runs pause while the laptop sleeps and resume on wake |
| Homelab | a systemd user unit with lingering and a health timer | snapshots to a network share, or Litestream to S3-compatible storage or sftp | an always-on box; you can close your laptop |
| Company | systemd or your service manager on a server | built-in snapshots today | hosted Postgres and workers that pull work are planned, not built |

Sessions run in [herdr-core](https://herdr.dev) (`hc`) terminals that keep running after you log out. A reboot or a lost session is repaired on the next pass. You watch the runner from the terminal: `hivemill run status`, `hivemill report`, `hivemill ask list` and the morning digest (`hivemill digest`). The web UI and the Herdr desktop dashboard show the legacy pipeline, not runner state (see [The web UI](#the-web-ui)).
