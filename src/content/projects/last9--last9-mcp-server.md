---
repo: "last9/last9-mcp-server"
name: "last9-mcp-server"
description: "Last9 MCP Server"
readmeQualityOk: true
url: "https://github.com/last9/last9-mcp-server"
homepage: "https://last9.io/mcp"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["claude", "cursor", "mcp", "observability", "vibe-coding", "monitoring", "ai", "ai-agents", "gemini-cli-extension", "gemini-cli-extensions"]
stars: 64
forks: 15
openIssues: 164
closedIssues: 178
watchers: 3
contributors: 22
recentReleases: 0
createdAt: "2025-03-28T01:46:45Z"
lastCommitAt: "2026-12-29T11:38:02Z"
lastReleaseAt: "2025-08-20T06:18:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 50
maintainers: ["prathamesh-sonpatki", "coder9io"]
openGraphImageUrl: "https://opengraph.githubassets.com/4206ceadd63e16f284807cab4816dccc9f6c1aa64addef4d99244e25a210fdc6/last9/last9-mcp-server"
discussionCount: 1
---

# Last9 MCP Server

Your AI agent doesn't know what's broken in production. This fixes that.

[Last9 MCP Server](https://last9.io/mcp/) connects Claude, Cursor, Windsurf, and any other MCP-capable AI assistant directly to your production observability data — logs, metrics, traces, exceptions, database queries, alerts, and deployments. The agent stops guessing and starts reading the actual signal.

- [Watch the demo](https://www.youtube.com/watch?v=AQH5xq6qzjI)
- [Announcement post](https://last9.io/blog/launching-last9-mcp-server/)

---

## Start in 30 seconds (Hosted)

No binary to install. No tokens to manage. One URL, OAuth in your browser, done.

Use `https://app.last9.io/api/mcp` in your MCP client.

### Claude Code

```bash
claude mcp add --transport http last9 https://app.last9.io/api/mcp
```

Type `/mcp`, select last9, authenticate. That's it.

### Cursor

**Settings > MCP > Add New MCP Server:**

```json
{
  "mcpServers": {
    "last9": {
      "type": "http",
      "url": "https://app.last9.io/api/mcp"
    }
  }
}
```

Click **Connect**, complete OAuth.

### VS Code

Requires v1.99+. Open Command Palette → **MCP: Add Server**, paste the URL, authenticate.
