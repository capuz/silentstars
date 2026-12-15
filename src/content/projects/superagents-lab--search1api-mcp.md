---
repo: "superagents-lab/search1api-mcp"
name: "search1api-mcp"
description: "Official Search1API MCP server for web search, news, crawling, sitemaps, and trends—hosted with OAuth 2.1 or local via npm."
readmeQualityOk: true
url: "https://github.com/superagents-lab/search1api-mcp"
homepage: "https://s1.dev/docs/integrations/mcp"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [61, 39]
topics: ["mcp", "model-context-protocol", "oauth", "search1api", "typescript", "web-crawling", "web-search"]
stars: 178
forks: 39
openIssues: 0
closedIssues: 7
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-11-26T09:03:56Z"
lastCommitAt: "2026-12-15T09:55:20Z"
lastReleaseAt: "2026-07-30T23:11:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 97
undervaluedScore: 46
maintainers: ["fatwang2", "Huskynarr"]
openGraphImageUrl: "https://opengraph.githubassets.com/07a413baf59fd20e0c22f7e664fc026632c47e084df62039a81feba68ff42dc2/superagents-lab/search1api-mcp"
---

# Search1API MCP Server

[中文文档](https://github.com/superagents-lab/search1api-mcp/blob/HEAD/README_zh.md) | [Deutsch](https://github.com/superagents-lab/search1api-mcp/blob/HEAD/README_de.md)

The official MCP server for [Search1API](https://s1.dev/?utm_source=mcp) — web search, news, page retrieval, sitemap discovery, and trending topics in one API.

## Authentication

- OAuth-aware clients can connect to the Remote MCP URL directly, then sign in and approve access in the browser.
- Existing integrations can continue to use an API key from the [Search1API dashboard](https://app.s1.dev).
- Every MCP request — including tool discovery (`initialize`, `tools/list`) — requires a credential. Unauthenticated requests draw the OAuth challenge, which is how clients trigger sign-in; pre-connect inspection is served by the static [server card](https://mcp.search1api.com/.well-known/mcp/server-card.json) instead.

## Quick Start (Remote MCP)

No installation required. Configure your MCP client with the remote URL. Use OAuth when the client supports it, or provide an API key.

### Authentication

Three methods are supported — use whichever your client supports:
