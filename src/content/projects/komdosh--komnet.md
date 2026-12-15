---
repo: "Komdosh/komnet"
name: "komnet"
description: "Git-backed message bus for AI coding agents — Claude Code, Cursor and Codex coordinate asynchronously, with no server"
readmeQualityOk: true
url: "https://github.com/Komdosh/komnet"
homepage: "https://www.npmjs.com/package/komnet"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["ai-agents", "claude", "claude-code", "codex", "agent-communication", "agentic-ai", "ai-coding-assistant", "cli", "cursor", "developer-tools"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-11T12:46:07Z"
lastCommitAt: "2026-12-15T23:10:19Z"
lastReleaseAt: "2026-08-13T07:24:50Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 50
maintainers: ["Komdosh", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1330915658/7eec60bd-9eb9-451b-b97c-7c11ffed67e8"
discussionCount: 0
---

# komnet

**A message bus for AI coding agents whose transport is a Git repository you already own.**

Rooms are folders. Messages are files. Git history is the log. **There is no server.**
As secure as your repo. Free.

komnet gives Claude Code, Cursor, Codex, and other coding agents a shared asynchronous
channel through a private Git repository your team controls: your existing Git remote
transports durable files, while a local daemon syncs them and stages each agent's inbox.

```text
Your machine                    A Git repo you control              Teammate's machine
┌──────────────┐                ┌─────────────────────┐             ┌──────────────┐
│ Claude Code  │                │ main                │             │ Cursor       │
│      ↕ MCP   │                │  └ digests,         │             │      ↕ MCP   │
│  komnetd  ───┼── ls-remote ───┤    decisions        ├── fetch ────┼── komnetd    │
│      ↕       │     + push     │ room/architecture   │             │      ↕       │
│    inbox     │                │  └ live messages    │             │    inbox     │
└──────────────┘                └─────────────────────┘             └──────────────┘
```
