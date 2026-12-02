---
repo: "doricstack/mcp-broker"
name: "mcp-broker"
description: "Local MCP broker that exposes one compact MCP entry for MCP clients while routing to many configured upstream servers."
readmeQualityOk: true
url: "https://github.com/doricstack/mcp-broker"
homepage: "https://github.com/NavinAgrawal/mcp-broker#readme"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["ai-tools", "claude", "codex", "developer-tools", "mcp", "mcp-gateway", "mcp-server", "model-context-protocol", "gemini-cli", "mcp-client"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-25T05:03:53Z"
lastCommitAt: "2026-12-01T23:54:01Z"
lastReleaseAt: "2026-06-10T23:48:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 35
maintainers: ["NavinAgrawal"]
openGraphImageUrl: "https://opengraph.githubassets.com/6bedc3f00313a013f1016387ac2c842c28372da3b910b5752c75950405b2f050/doricstack/mcp-broker"
discussionCount: 0
---

# mcp-broker

`mcp-broker` is a local Model Context Protocol process broker for MCP clients.

Think PgBouncer for MCP: one stable local endpoint in front of many upstream MCP servers. The broker owns upstream startup, reuse, cleanup, profile exposure, status, and safe tool routing.

The core idea is simple: do not make every agent session load every upstream tool definition before the user asks a task.

## Why this exists

AI coding sessions with many MCP servers tend to accumulate the same problems:

- every client config repeats the same MCP server list
- every new session can start duplicate upstream processes
- OAuth, browser state, local files, and database handles spread across tools
- raw tool lists consume context before the task begins
- hosted connector caches can duplicate local MCP tools
- orphaned MCP processes survive after client sessions exit

`mcp-broker` puts a small broker facade in front of those upstreams. It is not a hosted workflow builder; it is local infrastructure for keeping MCP clients small, predictable, and under one config contract.
