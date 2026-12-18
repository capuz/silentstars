---
repo: "nodemode-dev/form.md"
name: "form.md"
description: "form.md - instead of Notion: a workspace for people & agents from the FormAI family of apps. Documents, databases & realtime editing in one Go binary w/ one SQLite file. Self-hosted, no account; agents work in it over MCP. Free & open-source under Apache-2.0."
readmeQualityOk: true
url: "https://github.com/nodemode-dev/form.md"
homepage: "https://formai.tools/download/?utm_source=github"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [50, 40]
topics: ["agentic-ai", "ai-assisted", "crdt", "database", "documents", "form-alternative-interfaces", "form-app", "form-apps", "knowledge-base", "local-first"]
stars: 40
forks: 2
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-21T04:21:24Z"
lastCommitAt: "2026-12-18T05:43:31Z"
lastReleaseAt: "2026-12-01T04:12:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 47
maintainers: ["nodemode-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/4735182c4a5b80c0e0796675ee0d65f0b4d993ba444d7c21190b5b57775e4047/nodemode-dev/form.md"
---

Pages, database views, comments, sharing and publishing,<br>
  in one Go binary with one SQLite file. Self-hosted, no account elsewhere.

## Features

## Everything in the box

## Built for agents

The window's commands, the REST API and the MCP server all act on the same pages and databases.

```sh
./form-md cli list              # every command in the open window
./form-md cli describe ID       # one command with its typed parameters
./form-md mcp                   # MCP server on stdio for Claude Code, Codex, OpenCode, Grok Build, Cursor and Antigravity
```

In the app's terminal panel, Claude Code, Codex, OpenCode, Grok Build, Cursor and Antigravity each open in a tab of their own already connected to form.md, Ollama opens with a local model, and a program that is not installed is listed under Not found with an Install button that runs its maker's installer in a tab, with the command shown.

`.mcp.json` and `.cursor/mcp.json` are already wired in this repo. The server also answers MCP over HTTP at `/mcp` and publishes its REST reference at `/api/docs`. See [`AGENTS.md`](https://github.com/nodemode-dev/form.md/blob/HEAD/AGENTS.md).
