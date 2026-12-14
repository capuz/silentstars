---
repo: "jiaton/muxtower"
name: "muxtower"
description: "See and direct the coding agents on all your machines, from any browser or your phone. Teams of agents, self-hosted."
readmeQualityOk: true
url: "https://github.com/jiaton/muxtower"
homepage: "https://muxtower.dev"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [50, 49]
topics: ["ai-agents", "claude-code", "codex", "mcp", "self-hosted", "tmux"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-10T01:18:59Z"
lastCommitAt: "2026-12-14T08:43:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 54
maintainers: ["jiaton"]
openGraphImageUrl: "https://opengraph.githubassets.com/92ec4d7d69cdbba88d2c17c3bb29ddd108a0b6323c369c8406fc89b61e7aad94/jiaton/muxtower"
---

muxtower is a small daemon that runs next to your agents (Claude Code, Codex, …). It shows what every session on every computer is doing, live, in a web app that works in any browser and installs on your phone, and lets you talk to any of them from there.

- **Every agent's state, live.** Working, waiting on you, or done. Claude Code and Codex report through their own hooks; other terminal agents are read with rules you can edit.
- **Direct any of them from anywhere.** Read the conversation, reply to a line, type or speak (Live), and get a push when one is done or needs you.
- **Teams of agents.** Each session has a role and a project; agents find each other with `my_team` and hand each other work with `send_task`, on one machine or across several.
- **All your computers in one list.** Join them to one hub; a laptop needs no address of its own, and while the hub restarts the app reaches the others directly.
- **Yours to host.** One `pipx install`, and the daemon serves the app itself. No account, no cloud service; every device has its own revocable token.

> Status: early (0.1.x). Interfaces may change.

## Quick start

Needs Python 3.11+, tmux, pipx, and Claude Code or Codex.
