---
repo: "samliew/local-mcp"
name: "local-mcp"
description: "Expose a local private MCP server with various services over Tailscale Funnel with auth, security guardrails, and a LAN/loopback-only dashboard."
readmeQualityOk: true
url: "https://github.com/samliew/local-mcp"
homepage: "https://samliew.github.io/local-mcp/"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [55, 44]
topics: ["mcp-server", "artificial-intelligence", "llm-agents", "llm-tools"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-05T06:10:41Z"
lastCommitAt: "2026-12-26T23:45:14Z"
lastReleaseAt: "2026-12-23T13:47:12Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 70
undervaluedScore: 61
maintainers: ["samliew", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3c78a4fcd67a77009faaef72a042b0333859ae0b9a00ac9a50a986ee9433feb/samliew/local-mcp"
---

# Local MCP (`local-mcp`)

Expose private local capabilities — **browser**, **files**, **terminal**, **desktop**, **downloads**, **authenticated API/webhook & external MCP connectors**, **local databases**, **scheduled DAG automations**, and **managed SSH/SFTP** — to cloud and local AI clients (Claude Web, ChatGPT, Antigravity, Cursor) through one authenticated [MCP](https://modelcontextprotocol.io) gateway. Publish it over **Tailscale Funnel** or **Cloudflare Tunnel**, or keep it loopback-only, and watch everything from a live local dashboard.

## Contents

- [Features](#features)
- [Tools](#tools)
- [Configuring LLMs for Task Agents](#configuring-llms-for-task-agents)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Connecting AI Clients](#connecting-ai-clients)
- [CLI Reference](#cli-reference)
- [Configuration & Data Locations](#configuration--data-locations)
- [Security Model](#security-model)
- [Troubleshooting](#troubleshooting)
- [Development](#development)
- [License](#license)
