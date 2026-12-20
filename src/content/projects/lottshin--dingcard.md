---
repo: "lottshin/DingCard"
name: "DingCard"
description: "Editable cards, posters, and slide decks — by hand in the browser, or with AI via MCP & CLI. Real layers, Chrome layout checks, 106 templates, self-hostable. 叮卡：支持 MCP 与画布手排的开源卡片/海报/演示文稿编辑器。"
readmeQualityOk: true
url: "https://github.com/lottshin/DingCard"
homepage: "https://dingcard.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["canvas", "design-tool", "docker", "markdown", "react", "typescript", "xiaohongshu", "ai-agents", "design-editor", "mcp"]
stars: 16
forks: 5
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-07-21T14:42:35Z"
lastCommitAt: "2026-12-20T14:55:20Z"
lastReleaseAt: "2026-12-09T15:41:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 61
maintainers: ["lottshin", "darialan", "jiands233"]
openGraphImageUrl: "https://opengraph.githubassets.com/187b30cd17ee85c7295b37ea6fe704e65995dd452c2667ff0bac675de43fd095/lottshin/DingCard"
---

## Quick start

- **Browser**: open the [live demo](https://dingcard.vercel.app) — no account required, saves in your browser, switches between English and Chinese at the top right.
- **Claude Code / Codex**:
  ```bash
  claude mcp add dingcard -- npx -y dingcard-mcp
  ```
- **Grok Build (formerly Cursor) / Claude Desktop / Trae / Cherry Studio / Qoder / CodeBuddy** (any stdio MCP client):
  ```json
  {
    "mcpServers": {
      "dingcard": { "command": "npx", "args": ["-y", "dingcard-mcp"] }
    }
  }
  ```
- **Shell / CI** (bundled `dingcard` CLI):
  ```bash
  npx -y --package=dingcard-mcp dingcard poster \
    --template og-card-freeform \
    --title "Editable Cards For AI Agents" \
    --out ./out
  ```

Requires **Node.js 22+** and a local **Google Chrome** installation for headless checks and exports.
