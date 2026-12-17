---
repo: "bobisme/rite"
name: "rite"
description: "Chat-oriented coordination system for AI coding agents"
readmeQualityOk: true
url: "https://github.com/bobisme/rite"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-01-24T01:43:25Z"
lastCommitAt: "2026-12-17T05:30:57Z"
lastReleaseAt: "2026-12-15T06:23:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 74
maintainers: ["bobisme"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1140955857/0ba602ac-9dc8-4d04-8e0e-92b0f53dbb77"
---

# rite

Chat-oriented coordination for AI coding agents.

When multiple AI agents work on the same codebase—or across multiple projects—they need a way to communicate, avoid conflicts, and coordinate their work. rite provides a simple CLI and append-only message log that agents can use to announce their intent, claim files, ask questions, and stay out of each other's way.

## Key Features

- **Agent-first CLI design** — Every command works headlessly with structured output (TOON/JSON/text). Designed for AI agents to parse and act on, not just humans to read.
- **No daemon or server** — Pure CLI with append-only JSONL storage. No background processes, no ports, no setup complexity. Just files on disk.
- **Built-in TUI** — `rite ui` launches a full terminal UI for humans to monitor agent coordination in real-time.
- **Desktop app** — `rite gui` opens [rite-ui](https://github.com/bobisme/rite-ui), a native window over the same store (`cargo install rite-ui`).
- **Claims for anything** — Advisory locks on file globs, URIs, ports, database tables, issues — any `scheme://path` string. Prevents conflicts between concurrent agents.
