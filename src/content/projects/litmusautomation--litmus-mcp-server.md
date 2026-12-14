---
repo: "litmusautomation/litmus-mcp-server"
name: "litmus-mcp-server"
description: "Official MCP server for configuring Litmus instances."
readmeQualityOk: true
url: "https://github.com/litmusautomation/litmus-mcp-server"
homepage: "https://litmus.io/"
language: "Python"
languages: ["Python"]
languagePcts: [78]
topics: ["industrial", "mcp", "mcp-server", "litmus-edge", "sdk", "sdk-python", "litmus-edge-manager", "litmusautomation"]
stars: 13
forks: 5
openIssues: 0
closedIssues: 2
watchers: 5
contributors: 6
recentReleases: 0
createdAt: "2025-05-01T21:45:01Z"
lastCommitAt: "2026-12-14T19:51:59Z"
lastReleaseAt: "2026-05-05T23:27:42Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 74
maintainers: ["parthShahLitmus", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/93b9537270a1183ea7846c1b6df419c3302cfa71c8726b81170cfcede1330a2d/litmusautomation/litmus-mcp-server"
---

# Litmus MCP Server

The official [Litmus Automation](https://litmus.io) **Model Context Protocol (MCP) Server** enables LLMs and intelligent systems to interact with [Litmus Edge](https://litmus.io/products/litmus-edge) for device configuration, monitoring, and management. It is built on top of the MCP SDK and adheres to the [Model Context Protocol spec](https://modelcontextprotocol.io/).

## Table of Contents

- [Quick Launch](#quick-launch)
  - [HTTPS Deployment](#https-deployment)
  - [Web UI](#web-ui)
  - [Persistent Configuration](#persistent-configuration)
  - [Claude Code CLI](#claude-code-cli)
  - [Cursor IDE](#cursor-ide)
  - [VS Code / Copilot](#vs-code--github-copilot)
  - [Windsurf](#windsurf)
- [STDIO - Claude Desktop](#stdio-with-claude-desktop)
- [Tips](#Tips)
- [Tools](#available-tools)
- [Litmus Central](#litmus-central)
---

## Quick Launch

### Start an HTTP MCP Server using Docker

Run the server in Docker (HTTP only)

```bash
docker run -d --name litmus-mcp-server -p 8000:8000 ghcr.io/litmusautomation/litmus-mcp-server:latest
```

The HTTP server exposes both MCP transports on port 8000:
