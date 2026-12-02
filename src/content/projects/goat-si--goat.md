---
repo: "goat-si/goat"
name: "goat"
description: "GOAT: one control surface for Claude Code, Codex, Cursor and more, across your machines. Fork of T3 Code."
readmeQualityOk: true
url: "https://github.com/goat-si/goat"
homepage: "https://trygoat.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["ai-agents", "claude-code", "codex", "coding-agents", "cursor", "desktop-app", "developer-tools", "mcp", "remote-development", "t3code"]
stars: 189
forks: 22
openIssues: 99
closedIssues: 1290
watchers: 1
contributors: 267
recentReleases: 10
createdAt: "2026-10-10T13:53:40Z"
lastCommitAt: "2026-12-02T07:32:40Z"
lastReleaseAt: "2026-11-06T23:41:33Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 98
undervaluedScore: 35
maintainers: ["lidge-jun"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8e4ea141fecb2278672607f6af2d05f9452be19eed787a31661606e839a789d/goat-si/goat"
discussionCount: 7
---

GOAT runs the coding agents you already use, such as Claude Code, Codex and Cursor, on the machines you own: your laptop, a desktop at home, an SSH server or a cloud machine. You steer all of them from one place, whether that is the desktop app, a browser or your phone. Agents can start work on another machine, follow it, and hear back when it finishes, and **Fleet** shows you what is running and what needs you.

## Every machine is an environment

Each machine you work on runs a GOAT server. The server and the state it owns (projects, threads, provider sign-ins and memory) form an **environment**. Clients connect to as many environments as you like, and an environment can reach others: an SSH host gets its GOAT runtime on first use, a GOAT server you already run can be linked for agents with a pairing link, and on Windows a WSL distro runs its own environment.

## What GOAT adds

GOAT began as a fork of [T3 Code](https://github.com/pingdotgg/t3code) and keeps its fast, event-sourced core. On top of it, GOAT adds:
