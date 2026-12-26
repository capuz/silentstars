---
repo: "zoharbabin/web-researcher-mcp"
name: "web-researcher-mcp"
description: "Search the web and primary sources, read full pages, and check every citation. MCP server for Claude, Cursor, Codex and more. Runs on your machine."
readmeQualityOk: true
url: "https://github.com/zoharbabin/web-researcher-mcp"
homepage: "https://zoharbabin.com/web-researcher-mcp/"
language: "Go"
languages: ["Go"]
languagePcts: [86]
topics: ["ai", "claude", "content-extraction", "go", "llm", "mcp", "model-context-protocol", "research", "web-scraping", "web-search"]
stars: 108
forks: 20
openIssues: 3
closedIssues: 403
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-05-18T14:27:02Z"
lastCommitAt: "2026-12-26T20:36:46Z"
lastReleaseAt: "2026-05-20T05:20:14Z"
status: "thriving"
tags: ["funded"]
healthScore: 97
undervaluedScore: 38
maintainers: ["zoharbabin", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1242551488/5d13d0e8-bff7-4fff-93f3-8bacc99a7fd1"
fundingLinks: ["GITHUB:https://github.com/zoharbabin"]
---

Search the web and primary sources: SEC filings, court records, patents, clinical trials, full-text papers.<br/> Read whole pages, including pages behind your own logins, like LinkedIn and X.<br/> Check every citation, keep your research across chats, and run it all on your machine.<br/> No API key needed to start.

⭐ If you're tired of AI making things up, and [web-researcher-mcp](https://github.com/zoharbabin/web-researcher-mcp/) helps you, give us a star ⭐ — it helps more teams discover the project.  

### Get started in 30 seconds

**Python users — `uvx` (no compile, any OS):**
```bash
# One-time: install uv (skip if you already have it)
curl -LsSf https://astral.sh/uv/install.sh | sh        # macOS/Linux  (Windows: winget install astral-sh.uv)

claude mcp add --scope user web-researcher -- uvx web-researcher-mcp
```
[`uv`](https://docs.astral.sh/uv/) fetches the right prebuilt binary for your platform and runs it — no Go, no compile, no manual PATH. Point any MCP client at `uvx web-researcher-mcp`. Also works with `uv tool install web-researcher-mcp` or `pip install web-researcher-mcp`.
