---
repo: "opsmill/infrahub-mcp"
name: "infrahub-mcp"
description: "MCP server for Infrahub"
readmeQualityOk: true
url: "https://github.com/opsmill/infrahub-mcp"
homepage: "https://docs.infrahub.app"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["agent", "ai", "coding-agent", "infrahub", "infrastructure", "llm", "mcp-server", "network", "sot", "claude-code"]
stars: 10
forks: 5
openIssues: 19
closedIssues: 10
watchers: 11
contributors: 19
recentReleases: 0
createdAt: "2025-05-13T12:52:18Z"
lastCommitAt: "2026-12-15T10:02:43Z"
lastReleaseAt: "2026-06-08T11:50:42Z"
status: "thriving"
tags: ["community_watch"]
healthScore: 85
undervaluedScore: 65
maintainers: ["saltas888", "dependabot[bot]", "opsmill-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6d0ffa7b7f3a05dfafa7d5d38ddf77d5e2845ed33276522e05c471cda613f00/opsmill/infrahub-mcp"
---

# Infrahub MCP Server

Infrahub MCP Server connects AI assistants and IDE agents to [Infrahub](https://github.com/opsmill/infrahub) using the open [Model Context Protocol](https://modelcontextprotocol.io) standard — so agents can query, create, update, and propose changes to your infrastructure data through a consistent, audited interface. It works with any MCP-compatible client (Claude Desktop, VS Code, Cursor, CLI agents, and more) with no custom glue code required.

All writes are branch-isolated and require human approval before merging — agents never modify your default branch directly.

## Installation

```bash
pip install infrahub-mcp
# or
uv pip install infrahub-mcp
```

Docker:

```bash
docker pull registry.opsmill.io/opsmill/infrahub-mcp:latest
# or use Docker Compose:
docker compose up -d
```

## Quickstart

Point the server at your Infrahub instance via environment variables, then run it over the transport your client expects.

**stdio** (default — for Claude Desktop, VS Code, Cursor):

```bash
export INFRAHUB_ADDRESS=http://localhost:8000
export INFRAHUB_API_TOKEN=<your-token>
infrahub-mcp
```

**Streamable HTTP** (for remote clients, sidecar deployments):
