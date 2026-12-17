---
repo: "itismyfield/AgentDesk"
name: "AgentDesk"
description: "AI agent orchestration platform — a single Rust binary that runs Claude Code, Codex, and Antigravity sessions through Discord, with a web dashboard"
readmeQualityOk: true
url: "https://github.com/itismyfield/AgentDesk"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
stars: 11
forks: 6
openIssues: 130
closedIssues: 3822
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-03-19T00:28:30Z"
lastCommitAt: "2026-12-17T11:23:38Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 67
maintainers: ["itismyfield", "google-labs-stitch[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/84ef92d057250f1225544f5b7aeb6d0dc6f18adfe1811040fbc6b2711249a7a4/itismyfield/AgentDesk"
---

# AgentDesk

> AI agent orchestration platform — a single Rust binary that hosts Claude Code, Codex, and Antigravity sessions, connects them to Discord channels, and serves a web dashboard.

AgentDesk lets you run multiple AI coding agents as a coordinated team. Each agent lives in a Discord channel and works inside a hosted terminal session of its provider CLI, so you can talk to it from Discord or type into its terminal directly. Routines, campaigns, and decision requests cover scheduled work, multi-step work, and choices that need a person. Several machines can share one PostgreSQL control plane.

> **Project status.** AgentDesk is being made smaller on purpose. The kanban pipeline, auto-queue, review automation, and JavaScript policy engine that earlier versions of this README described have been retired ([#8705](https://github.com/itismyfield/AgentDesk/issues/8705)). See [Direction](#direction) for what is going away, what stays, and where the code is heading.

## Quick Start

### One-Click Install (macOS)

```bash
curl -fsSL https://raw.githubusercontent.com/itismyfield/AgentDesk/main/scripts/install.sh | bash
```
