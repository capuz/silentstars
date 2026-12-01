---
repo: "Nekzus/npm-sentinel-mcp"
name: "npm-sentinel-mcp"
description: "A powerful Model Context Protocol (MCP) server that revolutionizes NPM package analysis through AI."
readmeQualityOk: true
url: "https://github.com/Nekzus/npm-sentinel-mcp"
homepage: "https://www.npmjs.com/@nekzus/mcp-server"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["mcp", "npm", "npm-package", "mcp-servers"]
stars: 20
forks: 11
openIssues: 0
closedIssues: 5
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2025-03-20T22:58:57Z"
lastCommitAt: "2026-12-01T21:47:35Z"
lastReleaseAt: "2025-03-21T04:18:01Z"
status: "thriving"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 92
undervaluedScore: 61
maintainers: ["Nekzus", "github-actions[bot]", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2b119dca0115ae0e68e0692eb69cdd028f1b2ac86dea735828718552c44fc0f/Nekzus/npm-sentinel-mcp"
fundingLinks: ["KO_FI:https://ko-fi.com/nekzus"]
---

# NPM Sentinel MCP

A **Model Context Protocol (MCP)** server built on `@modelcontextprotocol/server` and `@modelcontextprotocol/core` (`2.4.0`) for real-time npm package intelligence. It supports Dual-Era MCP clients (`2025-11-25` and `2026-07-28`) across **STDIO** and **Web Standard Streamable HTTP** (`@nekzus/mcp-server/http`) with a runtime-agnostic shared core free of `node:*` built-ins and `node-fetch`.

## Key Features

- **Dual-Era MCP v2 & v1 Protocol**: Full `outputSchema` Zod validation, dual `content` + `structuredContent` responses, `CacheHint` headers (`3_600_000` ms on discovery and static docs, `300_000` ms on package resources), structured `stderr` logging (`traceId` via `traceparent`), cooperative cancellation (`ctx.mcpReq.signal`), and `notifications/progress` reporting via `_meta.progressToken`.
