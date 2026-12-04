---
repo: "AmajinXLab/gemini-pc-agent"
name: "gemini-pc-agent"
description: "MCP server + Local Admin Dashboard to let Gemini Web safely control a Windows - Linux PC"
readmeQualityOk: true
url: "https://github.com/AmajinXLab/gemini-pc-agent"
language: "Python"
languages: ["Python"]
languagePcts: [61]
stars: 48
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-02T16:25:23Z"
lastCommitAt: "2026-12-04T04:40:01Z"
lastReleaseAt: "2026-12-04T04:40:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 24
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/02b725f3c563bd338a24397a30a429a2fec33a848ac09b1cb34f2c5897d3552e/AmajinXLab/gemini-pc-agent"
---

# Gemini Web → PC Agent (Windows & Linux)

An **MCP (Model Context Protocol) server + offline-first Local Admin Dashboard** that lets **Gemini Web** (`gemini.google.com`) safely control your Windows PC or Linux machine: run shell commands, edit files, inspect UI, automate browsers, manage Git repositories, and bridge external MCP servers — all protected by granular security guardrails.

```
Gemini Web (gemini.google.com)                 Your Browser (localhost ONLY)
        │  HTTPS + Shared Secret                       │  http://127.0.0.1:8768
        ▼                                              ▼
Tailscale Funnel / Serve (or Cloudflare)       Local Admin Dashboard (admin.py)
        │  → http://127.0.0.1:8767                     │  (admin-token.txt + CSRF + TOTP)
        ▼                                              │
WindowsPCAgent (server.py — 61 MCP tools) ◄── config.json ──► watchdog.py
        │                                                       (auto-restart + scheduler)
        ▼
Windows 10/11 or Linux Desktop/Headless + External MCP Hub (mcp_servers.json)
```

---
