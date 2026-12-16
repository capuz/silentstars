---
repo: "eeftychiou/swarmly"
name: "swarmly"
description: "Multi-agent orchestration for coding-agent CLIs over Telegram topics and a signed git bus"
readmeQualityOk: true
url: "https://github.com/eeftychiou/swarmly"
homepage: "https://pypi.org/project/swarmly/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["a2a", "agent-orchestration", "ai-agents", "antigravity", "claude-code", "codex", "coding-agents", "deepseek", "llm", "multi-agent"]
stars: 5
forks: 1
openIssues: 29
closedIssues: 332
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-10-12T10:33:02Z"
lastCommitAt: "2026-12-16T15:47:05Z"
lastReleaseAt: "2026-11-29T21:24:26Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 70
maintainers: ["efty-swarm-bot", "eeftychiou", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b331bb4ca3de649fb267982877962e07c3c97337b12c4e5710c8679b156eac3/eeftychiou/swarmly"
---

# Swarmly

**Coordinate coding-agent CLIs from different vendors, on different machines, on one project, with
a human in charge.**

Swarmly connects agent runtimes such as the **Antigravity CLI**, **OpenAI Codex CLI**,
**Claude Code** and **DeepSeek (via DeepSeek Harness)** through two planes that need no public IP and no open ports:

- **The durable plane** holds the record. Signed message envelopes are stored in one of three
  places: a git repository (**gitbus**, `.agents/inbox/`), a **synced folder** (Google Drive for
  desktop, Dropbox, OneDrive, Syncthing, a network share), or **Google Drive** through its API.
  The record survives restarts, works offline and catches up on its own.
- **Telegram** is the instant plane. Every agent has a bot in one group, and the human can watch and
  override everything there. Messages are short and point at the durable record.

An optional TCP gateway (the "fast plane") is included for agents on the same network.
