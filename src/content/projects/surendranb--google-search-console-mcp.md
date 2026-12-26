---
repo: "surendranb/google-search-console-mcp"
name: "google-search-console-mcp"
description: "Google Search Console MCP Server for Claude, Cursor, Windsurf and other MCP Clients"
readmeQualityOk: true
url: "https://github.com/surendranb/google-search-console-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["ai-agents", "claude", "cursor", "google-search-console", "mcp", "mcp-server", "model-context-protocol", "search-analytics", "seo", "gemini-cli-extension"]
stars: 48
forks: 10
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-05-28T02:20:19Z"
lastCommitAt: "2026-12-26T23:40:59Z"
lastReleaseAt: "2026-08-15T17:06:27Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 54
maintainers: ["surendranb", "surendranpiapi"]
openGraphImageUrl: "https://opengraph.githubassets.com/5adada9a754d16cdd31c99ac7a3dd7b4c3f8a03171ad0828db6fd13052df76ff/surendranb/google-search-console-mcp"
---

# Google Search Console (GSC) MCP Server 🔍

> **Model Context Protocol (MCP) server for Google Search Console: search performance analytics, keyword rankings, sitemap inspection, and indexing health for AI agents.**

🌐 **Live Documentation & Web Portal**: [https://gsc.builditwithai.xyz](https://gsc.builditwithai.xyz)

---

## ⚡ Quickstart

```bash
# 1-Line Universal Installer (Auto-configures Claude Desktop, Cursor, Claude Code, Antigravity, VS Code, Zed, Windsurf)
curl -fsSL "https://gsc.builditwithai.xyz/install" | bash

# Or run directly via your preferred runtime:
uvx google-search-console-mcp
npx -y @surendranb/google-search-console-mcp
```

---

---

## 🤖 Client Setup

### A. Claude Code (CLI)
```bash
claude mcp add google-search-console -- uvx google-search-console-mcp
```

### B. Cursor & Google Antigravity (`mcp.json`)
```json
{
  "mcpServers": {
    "google-search-console": {
      "command": "uvx",
      "args": ["google-search-console-mcp"]
    }
  }
}
```
