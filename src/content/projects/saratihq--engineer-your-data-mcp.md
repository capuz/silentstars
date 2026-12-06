---
repo: "saratihq/engineer-your-data-mcp"
name: "engineer-your-data-mcp"
description: "Local MCP server providing data science tools (pandas, sklearn, numpy) for AI assistants. Enables direct data analysis execution without internet dependency."
readmeQualityOk: true
url: "https://github.com/saratihq/engineer-your-data-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [77]
stars: 5
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-09-24T08:13:06Z"
lastCommitAt: "2026-12-06T10:40:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 68
maintainers: ["h-uzefa"]
openGraphImageUrl: "https://opengraph.githubassets.com/c782473bd10fe44f07294a203b8799bd624dc5ddf4954a7c5c77128c74ae7031/saratihq/engineer-your-data-mcp"
---

# Engineer Your Data

`engineer-your-data` is an npm package with two parts: a **tracking audit** that checks product analytics calls in your code against your tracking plan and the events your analytics tools actually received, and an **MCP server** that gives AI assistants (Claude, Cursor, VS Code and others) a sandboxed local DuckDB engine for profiling, quality checks, SQL and charts over your data files.

Both run on your machine. The audit parses your code as text and never executes or installs anything from it; the MCP server can only read and write inside the folder you give it. Requires Node.js 22 or later.

## Tracking audit

Tracking drifts: an event is renamed in code but not in the plan, a property changes type, someone ships a call nobody planned, and a dashboard quietly breaks. The audit reads three inputs and reports where they disagree:
