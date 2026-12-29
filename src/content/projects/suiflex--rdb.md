---
repo: "suiflex/rdb"
name: "rdb"
description: "15 MB. Native. No Electron. Just your databases."
readmeQualityOk: true
url: "https://github.com/suiflex/rdb"
homepage: "https://rdb.suiflex.dev"
language: "Rust"
languages: ["Rust", "Slint"]
languagePcts: [72, 24]
topics: ["database", "rust", "db-editor", "slint", "desktop", "gui"]
stars: 24
forks: 9
openIssues: 0
closedIssues: 24
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-06-21T16:22:09Z"
lastCommitAt: "2026-12-29T10:28:59Z"
lastReleaseAt: "2026-07-13T01:27:43Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 52
maintainers: ["mulhamna", "arianao19", "wahyuakbarwibowo"]
openGraphImageUrl: "https://opengraph.githubassets.com/504e1df70a1ef2b0ae5215542c9df3fd9de0db04d17f99bba964c6cd39f225aa/suiflex/rdb"
fundingLinks: ["GITHUB:https://github.com/suiflex", "CUSTOM:https://saweria.co/suiflex"]
discussionCount: 1
---

# RDB — native database manager

A native, lightweight, cross-platform database manager built with Rust and Slint — in the spirit of TablePlus but compiled from a single codebase for macOS and Linux.

> Where RDB is headed and why — see [**VISION.md**](https://github.com/suiflex/rdb/blob/HEAD/VISION.md).

## Features

- **Multi-engine** — PostgreSQL, MySQL, MariaDB, Redis, Valkey, MongoDB, SQLite, Cassandra, SQL Server, Oracle, ClickHouse in one app
- **Native UI** — GPU-rendered via Slint (no webview, no Chromium, no Electron)
- **CLI and MCP** — manage scoped agent access with `rdb-cli mcp`; agent clients launch the separate `rdb-mcp` stdio server
- **In-app Assistant** — Ask suggests queries from schema and editor context; Agent can inspect metadata and run read queries when you request results.
