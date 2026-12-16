---
repo: "oxylabs/web-api-mcp"
name: "web-api-mcp"
description: "Self-hostable MCP server for the Oxylabs Web API"
readmeQualityOk: true
url: "https://github.com/oxylabs/web-api-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["mcp", "mcp-server", "mcp-servers", "mcp-tools", "web-api", "web-apis", "web-api-mcp"]
stars: 116
forks: 20
openIssues: 0
closedIssues: 1
watchers: 3
contributors: 15
recentReleases: 5
createdAt: "2026-08-23T19:03:15Z"
lastCommitAt: "2026-12-16T09:12:17Z"
lastReleaseAt: "2026-12-11T09:11:28Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 98
undervaluedScore: 37
maintainers: ["oxy-giedrius", "oxy-tg", "DeividasOxy"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3a28055c0863f8be3c8bc708473003d7c3829c996d2d4807ea3c417a97bf03c/oxylabs/web-api-mcp"
---

# Oxylabs Web API — MCP Server

This repository is a developer-focused, technical reference covering the official [Model Context Protocol](https://modelcontextprotocol.io) server for the Oxylabs Web API. It gives any MCP-capable agent live web access – search, scrape pages as Markdown or JSON, and call dedicated scrapers – through one MCP connection.

| | Remote MCP | Self-hosted MCP |
|---|---|---|
| **Runs on** | Oxylabs infrastructure | Your machine or infrastructure |
| **Setup** | Add the server URL and your API key to your client | Install the server (Python 3.10+ and `uv`), then configure your client |
| **Updates and maintenance** | Managed by Oxylabs | Managed by you |
| **Best for** | The quickest way to give a compatible agent access to Web API | Full control over the environment, or clients that can't connect to remote servers with a custom header |

The tools and their behavior are the same on both options, and the sections on self-hosting cover everything you need to run the server yourself.
