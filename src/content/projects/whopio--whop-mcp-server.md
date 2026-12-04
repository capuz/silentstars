---
repo: "whopio/whop-mcp-server"
name: "whop-mcp-server"
description: "The official public source for Whop's hosted MCP server"
readmeQualityOk: true
url: "https://github.com/whopio/whop-mcp-server"
homepage: "https://docs.whop.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["cloudflare-workers", "cursor", "mcp", "model-context-protocol", "typescript", "whop"]
stars: 5
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-11T20:24:06Z"
lastCommitAt: "2026-12-04T04:43:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 49
maintainers: ["github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/12dda96c226bfcacd0500da13399d5e891e30662705fe449c06b451cf806eb45/whopio/whop-mcp-server"
---

# Whop MCP Server

The official public source for Whop's hosted Model Context Protocol (MCP)
server. This implementation powers the remote endpoint at
[`https://mcp.whop.com/mcp`](https://mcp.whop.com/mcp) and the Whop plugin for
Cursor.

The hosted implementation uses browser-based OAuth so a
Whop API key never needs to be copied into an MCP client configuration.

> This repository is separate from the local,
> API-key-based [`@whop/mcp`](https://www.npmjs.com/package/@whop/mcp)
> package. Existing users of that package are unaffected by the hosted server.

## Connect from Cursor

When the Whop listing is live, install it from the Cursor Marketplace. For
development or pre-publication testing, add the following to your Cursor MCP
configuration:

```json
{
  "mcpServers": {
    "whop": {
      "type": "http",
      "url": "https://mcp.whop.com/mcp"
    }
  }
}
```

Do not add an API key, bearer token, or custom authorization header. On first
use, the MCP client discovers the server's OAuth metadata and opens Whop in the
browser for sign-in and authorization. Credentials are kept server-side rather
than placed in the client configuration or exposed to the model.
