---
repo: "github/gh-aw-mcpg"
name: "gh-aw-mcpg"
description: "GitHub Agentic Workflows MCP Gateway"
readmeQualityOk: true
url: "https://github.com/github/gh-aw-mcpg"
language: "Go"
languages: ["Go"]
languagePcts: [85]
stars: 192
forks: 65
openIssues: 7
closedIssues: 13807
watchers: 7
contributors: 15
recentReleases: 0
createdAt: "2025-12-10T21:43:52Z"
lastCommitAt: "2026-12-01T22:55:41Z"
lastReleaseAt: "2026-01-10T18:48:03Z"
status: "thriving"
tags: ["solo_builder", "community_hub"]
healthScore: 100
undervaluedScore: 41
maintainers: ["lpcox", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c6e6d77dd93909c15d133c2361a67d8add2687fcb87a5aa6c297f50e6309e95/github/gh-aw-mcpg"
discussionCount: 374
---

# MCP Gateway

A gateway for Model Context Protocol (MCP) servers.

This gateway is used with [GitHub Agentic Workflows](https://github.com/github/gh-aw) via the `sandbox.mcp` configuration to provide MCP server access to AI agents running in sandboxed environments.

## Quick Start

1. **Pull the Docker image** (when available):
   ```bash
   docker pull ghcr.io/github/gh-aw-mcpg:latest
   ```

2. **Create a configuration file** (`config.json`):
   ```json
   {
     "gateway": {
       "port": 8000,
       "domain": "${MCP_GATEWAY_DOMAIN}",
       "agentId": "${MCP_GATEWAY_AGENT_ID}"
     },
     "mcpServers": {
       "github": {
         "type": "stdio",
         "container": "ghcr.io/github/github-mcp-server:latest",
         "env": {
           "GITHUB_PERSONAL_ACCESS_TOKEN": ""
         }
       }
     }
   }
   ```
