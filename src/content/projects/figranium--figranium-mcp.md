---
repo: "figranium/figranium-mcp"
name: "figranium-mcp"
description: "Official Model Context Protocol (MCP) server for Figranium."
readmeQualityOk: true
url: "https://github.com/figranium/figranium-mcp"
homepage: "https://mcp.figranium.dev"
language: "TypeScript"
languages: ["TypeScript", "HTML"]
languagePcts: [76, 22]
topics: ["claude", "connector", "mcp", "mcp-server", "figranium"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-08-04T23:13:25Z"
lastCommitAt: "2026-11-28T12:05:24Z"
lastReleaseAt: "2026-09-19T10:38:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 51
maintainers: ["asernasr", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8562a70f35a346cf5a13567e7feee423bb00b8cb5d47f641a772423b15b4424c/figranium/figranium-mcp"
---

## Use Figranium with MCP

Figranium turns website workflows into reusable Tasks that AI agents can discover, create, and run through MCP. This server is the local STDIO client for connecting an MCP-compatible app to your Figranium instance.

> Looking for the hosted OAuth MCP instead? Connect compatible remote MCP clients to `https://mcp.figranium.dev/mcp`.

## Quick start

You need a running Figranium instance and an API key from Figranium settings.

Run the MCP server directly from npm:

```bash
FIGRANIUM_API_KEY=YOUR_API_KEY npx -y figranium-mcp
```

By default, it connects to Figranium at `http://localhost:11345`. To use another instance:

```bash
FIGRANIUM_BASE_URL=https://your-figranium-instance.example.com \
FIGRANIUM_API_KEY=YOUR_API_KEY \
npx -y figranium-mcp
```

### MCP client configuration

Most local MCP clients accept a configuration shaped like this:

```json
{
  "mcpServers": {
    "figranium": {
      "command": "npx",
      "args": ["-y", "figranium-mcp"],
      "env": {
        "FIGRANIUM_BASE_URL": "http://localhost:11345",
        "FIGRANIUM_API_KEY": "YOUR_API_KEY"
      }
    }
  }
}
```
