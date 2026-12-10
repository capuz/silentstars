---
repo: "grunion-ai/weave"
name: "weave"
description: "A portable work system you own, developed in the open. Connected records, documents and automations with native MCP, REST and CLI access for your existing agent. SQLite storage, zero runtime dependencies, no build step. MIT."
readmeQualityOk: true
url: "https://github.com/grunion-ai/weave"
homepage: "https://grunion-ai.github.io/weave/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["ai-agents", "airtable-alternative", "clickup-alternative", "database", "knowledge-base", "local-first", "low-code", "mcp", "mcp-server", "no-code"]
stars: 30
forks: 4
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-16T16:05:36Z"
lastCommitAt: "2026-12-10T15:58:12Z"
lastReleaseAt: "2026-09-09T16:51:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 33
maintainers: ["grunion-ai"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e28f78eb7c026e0e1e319994d3a40ab2e5670991b3c9882b31267900e9898dd/grunion-ai/weave"
discussionCount: 0
---

You already have an agent. weave works natively with it.
  Use your agent and the browser on the same work, locally, on your server,
  or on weave cloud. One Node process, SQLite workspace storage, zero runtime
  dependencies, no build step. MIT.

---

## For agents

weave stores structured work (tables, records, relations, documents) in one SQLite
file, and an agent drives it over MCP, REST or the CLI.

- Connect over MCP: `node bin/weave.js mcp --data <file.db>`, the same as
  `weave mcp --data <file>`. In Claude Code:
  `claude mcp add weave -- node /path/to/weave/bin/weave.js mcp --data /path/to/workspace.db`
- Or build from a file: `weave build <spec.json> --dry-run`, then again without
  `--dry-run`.
- Read [AGENTS.md › Using weave](https://github.com/grunion-ai/weave/blob/HEAD/AGENTS.md#using-weave) first: the primer,
  every tool by job, plans with turn budgets, and common errors with their fixes.
