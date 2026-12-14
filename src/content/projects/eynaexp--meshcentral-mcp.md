---
repo: "EynaExp/meshcentral-mcp"
name: "meshcentral-mcp"
description: "MCP server for controlling MeshCentral panels - manage devices, run commands, power actions via AI"
readmeQualityOk: true
url: "https://github.com/EynaExp/meshcentral-mcp"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 8
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-14T20:48:36Z"
lastCommitAt: "2026-12-14T10:00:10Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 45
undervaluedScore: 12
maintainers: ["EynaExp"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f5f2ae8a4186f2ce777b14e50bf1048e09762405f5487c30e7408e4dc8b0520/EynaExp/meshcentral-mcp"
---

# MeshCentral MCP Server

A Model Context Protocol (MCP) server that lets AI assistants control your MeshCentral panel.

## Features

- List, search, and manage devices (nodes)
- List and manage device groups (meshes)
- Run remote commands on devices (CMD, PowerShell, Linux shell, Agent console)
- Power actions (sleep, reset, poweroff, wake-on-LAN)
- Send toast notifications to devices
- Manage users (list, create, delete)
- View events and audit logs
- Device notes management
- Move devices between groups
- Intel AMT device scanning
- Login token authentication (avoids storing real passwords)
- Local file jail (prevents agent from reading .env or escaping designated directory)
- Confirmation tokens for destructive operations
- Connection health check (ping/pong)
- Output sanitization (ANSI stripping, truncation, prompt injection prevention)

## Setup

### 1. Install dependencies

```bash
cd meshcentral-mcp
npm install
```

### 2. Configure MeshCentral credentials

Copy `.env.example` to `.env`, set `MESH_SERVER_URL` and fill in one credential pair. Quote values containing `#` to preserve the full value.

```bash
cp .env.example .env
chmod 600 .env
```
