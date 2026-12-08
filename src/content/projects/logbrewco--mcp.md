---
repo: "LogBrewCo/mcp"
name: "mcp"
description: "Hosted MCP server that lets AI agents read LogBrew issues, logs, and traces from the projects you approve."
readmeQualityOk: true
url: "https://github.com/LogBrewCo/mcp"
homepage: "https://docs.logbrew.co/guides/mcp"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["ai-agents", "mcp", "mcp-server", "model-context-protocol", "observability", "dsh"]
stars: 5
forks: 2
openIssues: 6
closedIssues: 36
watchers: 2
contributors: 1
recentReleases: 5
createdAt: "2026-09-07T12:04:02Z"
lastCommitAt: "2026-12-08T17:58:24Z"
lastReleaseAt: "2026-11-07T18:02:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 69
maintainers: ["furkanerday", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/42bbec7069d1b644a17fe8c1fdbef6b58e3b89e65e4535b9ce439808fb482cd3/LogBrewCo/mcp"
---

# LogBrew MCP

The hosted LogBrew MCP server lets an AI agent read telemetry from your
LogBrew projects and, if you allow it, triage issues and set up projects. You
do not install it. Add its URL to your MCP client:

```text
https://logbrew.co/mcp
```

The earlier URL, `https://mcp.logbrew.co/mcp`, keeps working, so a client
that already uses it needs no change. Each URL is its own protected resource:
reconnect with the new URL to move a client to it.

- **Transport:** Streamable HTTP. The server accepts MCP protocol versions
  `2026-07-28`, `2025-11-25` and `2025-06-18`.
- **Authorization:** OAuth. Your client opens the LogBrew authorization page,
  you sign in, and you select the projects that the agent can read. The `read`
  scope lets the agent read. Operations that change data need the separate
  `write` scope, which you can decline when you approve the connection. A
  client can list the tools before you sign in. Every tool call needs the
  token. If you decline `write`, the tool list leaves out the tools that change
  data, so the agent does not call a tool that it cannot run.
- **Changes:** Without the `write` scope, the agent cannot change anything.
