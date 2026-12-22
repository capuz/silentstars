---
repo: "henfrydls/actual-budget-mcp"
name: "actual-budget-mcp"
description: "MCP server for Actual Budget. Query and manage your personal finances through Claude"
readmeQualityOk: true
url: "https://github.com/henfrydls/actual-budget-mcp"
homepage: "https://actual-mcp.henfrydls.com/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["actual-budget", "budgeting", "claude", "finance", "mcp", "mcp-server", "model-context-protocol", "personal-finance", "typescript", "gemini-cli-extension"]
stars: 25
forks: 2
openIssues: 18
closedIssues: 124
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-19T01:20:57Z"
lastCommitAt: "2026-12-22T12:46:36Z"
lastReleaseAt: "2026-06-07T03:07:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 94
undervaluedScore: 54
maintainers: ["henfrydls", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/34c0ccc2ea6f637d8ed6aafcd09705704edc0ab8176c5d8f97c27e1bce966162/henfrydls/actual-budget-mcp"
fundingLinks: ["GITHUB:https://github.com/henfrydls"]
discussionCount: 1
---

# actual-budget-mcp

Talk to your budget. An MCP server that connects [Actual Budget](https://actualbudget.org/) to Claude. Ask where the money went, get real analysis back, and let it write without holding your breath.

Listed in the [official Actual Budget community projects](https://actualbudget.org/docs/community-repos/).

## Features

- **Real analysis, not just lookups** - Projections, category trends, budget vs actual, and month summaries
- **Writes you can trust** - Every delete previews what it will remove and waits for you to confirm; `ACTUAL_READ_ONLY=1` hides the write tools from the model entirely ([Safety](#safety))
- **Multi-currency that survives reality** - Splits and residual reconciliation, not just a currency symbol
- **Recovers from an out-of-sync budget** - `repair_sync` rebuilds the local sync state when `@actual-app/api` and your server disagree, the failure that otherwise leaves every tool erroring
- **Ask about your budget in plain language** - "How much did I spend on food this month?" or "Am I over budget on anything?"
- **Create and manage transactions** - Add expenses, transfers, and edits without opening the app
- **Manage categories, payees, and…
