---
repo: "BaiGanio/aperio"
name: "aperio"
description: "One brain. Every AI agent. Nothing forgotten. — Self-hosted agent runtime for local or cloud AI and memory layer via MCP + Postgres + pgvector."
readmeQualityOk: true
url: "https://github.com/BaiGanio/aperio"
homepage: "https://baiganio.github.io/aperio/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
topics: ["local-ai", "ollama", "pgvector", "postgres", "self-hosted", "lancedb", "local-embeddings", "mcp", "docker"]
stars: 7
forks: 3
openIssues: 18
closedIssues: 316
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-03-08T22:10:54Z"
lastCommitAt: "2026-12-08T13:21:41Z"
lastReleaseAt: "2026-05-12T20:27:22Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 74
maintainers: ["BaiGanio", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1176308591/6325fbf4-b6c0-4868-a857-fe3dde93250b"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/aperio"]
discussionCount: 12
---

· <a href="https://baiganio.github.io/aperio/manual.html">Manual</a>
    · <a href="https://github.com/BaiGanio/aperio/wiki">Wiki</a>
    · <a href="https://github.com/BaiGanio/aperio/discussions">Discussions</a>
  
#### • 🌐 Site: [https://baiganio.github.io/aperio](https://baiganio.github.io/aperio) •

## What is Aperio?

Aperio keeps memories, conversations, and knowledge available to your AI agents.
It runs locally by default, stores data in SQLite, and exposes the same memory
through a web UI, terminal chat, and MCP-compatible tools.

## Quick start

### Easiest: Aperio-lite

For a guided installation, [download Aperio-lite](https://github.com/BaiGanio/aperio/releases/latest/download/aperio-lite.zip), unzip it, and double-click `START`.

### From source

Requirements: [Node.js 24+](https://nodejs.org/en/download). Docker is optional;
SQLite is the default and needs no separate database server.

```bash
git clone --depth 1 -b dev https://github.com/BaiGanio/aperio.git
cd aperio
npm install
npm run start:local
```

Open [http://localhost:31337](http://localhost:31337) when the server is ready.
