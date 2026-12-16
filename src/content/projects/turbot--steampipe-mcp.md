---
repo: "turbot/steampipe-mcp"
name: "steampipe-mcp"
description: "Enable AI assistants to explore and query your Steampipe data!"
readmeQualityOk: true
url: "https://github.com/turbot/steampipe-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai", "mcp", "mcp-server", "steampipe", "turbot-pipes"]
stars: 48
forks: 8
openIssues: 5
closedIssues: 7
watchers: 5
contributors: 4
recentReleases: 1
createdAt: "2025-03-11T20:03:38Z"
lastCommitAt: "2026-12-16T16:45:23Z"
lastReleaseAt: "2026-12-16T05:29:40Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 43
maintainers: ["e-gineer", "turbot-fleet[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8e4eddf7d78a7650c87ddc0d4129c4b1f17223f5297646ec91a9f7683dba169e/turbot/steampipe-mcp"
---

# Steampipe Model Context Protocol (MCP) Server

Unlock the power of AI-driven infrastructure analysis with [Steampipe](https://steampipe.io)! This Model Context Protocol server seamlessly connects AI assistants like Claude to your cloud infrastructure data, enabling natural language exploration and analysis of your entire cloud estate.

Steampipe MCP bridges AI assistants and your infrastructure data, allowing natural language:
- Queries across AWS, Azure, GCP and 100+ cloud services
- Security and compliance analysis
- Cost and resource optimization
- Query development assistance

Works with both local [Steampipe](https://steampipe.io/downloads) installations and [Turbot Pipes](https://turbot.com/pipes) workspaces, providing safe, read-only access to all your cloud and SaaS data.

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v22 or higher (includes `npx`). The minimum moves up when a Node.js line reaches end of life.
- For local use: [Steampipe](https://steampipe.io/downloads) installed and running (`steampipe service start`)
- For Turbot Pipes: A [Turbot Pipes](https://turbot.com/pipes) workspace and connection string
