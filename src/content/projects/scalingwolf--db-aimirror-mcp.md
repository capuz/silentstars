---
repo: "scalingwolf/db-aimirror-mcp"
name: "db-aimirror-mcp"
description: "MCP server for PostgreSQL, MySQL, MariaDB and SQLite that shows what your AI agent does, live in 3D. Read-only by default."
readmeQualityOk: true
url: "https://github.com/scalingwolf/db-aimirror-mcp"
homepage: "https://aimirror.thola.ai"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["mcp", "mcp-server", "model-context-protocol", "postgresql", "supabase", "mariadb", "mysql", "sqlite", "ai-agents", "beginner-friendly"]
stars: 5
forks: 24
openIssues: 69
closedIssues: 64
watchers: 0
contributors: 25
recentReleases: 10
createdAt: "2026-05-24T16:11:03Z"
lastCommitAt: "2026-12-29T05:34:45Z"
lastReleaseAt: "2026-12-24T01:59:52Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 81
maintainers: ["venkatharish253", "murshid440", "scalingwolf"]
openGraphImageUrl: "https://opengraph.githubassets.com/262dff3a6bf4d46bea32ac8ec38ee3e082c2030ac1e32ff663dcbb1409bb3c84/scalingwolf/db-aimirror-mcp"
discussionCount: 1
---

# DB AI Mirror MCP

A self-hosted [MCP](https://modelcontextprotocol.io) server that lets AI agents work with your databases. They can read PostgreSQL, Supabase, MySQL, MariaDB and SQLite, and (optionally) change PostgreSQL. [What works where](#other-databases). It runs over stdio, Streamable HTTP or legacy SSE.

**[Try the live demo](https://aimirror.thola.ai)** with an invented shop. There's nothing to install.

**See what the agent does.** [The mirror](#the-mirror) shows every step live in 3D, with the reason the agent gives for it.

**Read-only by default.** It can also ask a person to approve every change, hide personal data, stop expensive queries and record what each agent did.

## Try it in one minute

Open [aimirror.thola.ai](https://aimirror.thola.ai), or run the same demo yourself. No database, no AI and no keys. This starts the mirror with an invented shop and four questions to click:

```bash
docker run --rm -p 3000:3000 ghcr.io/scalingwolf/db-aimirror-mcp:latest --demo
```

Open `http://localhost:3000`. The questions and steps are prepared, but every query really runs. Settings for a real database are ignored in this mode.
