---
repo: "3aKHP/prts-mcp"
name: "prts-mcp"
description: "MCP Server for Arknights PRTS Wiki and local game data"
readmeQualityOk: true
url: "https://github.com/3aKHP/prts-mcp"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [69, 24]
topics: ["ai-agent", "anthropic", "arknights", "claude", "fanfiction", "game-data", "mcp", "mcp-server", "model-context-protocol", "prts"]
stars: 20
forks: 3
openIssues: 12
closedIssues: 43
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-08T14:25:53Z"
lastCommitAt: "2026-12-29T00:15:33Z"
lastReleaseAt: "2026-04-13T01:43:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 51
maintainers: ["3aKHP"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d51b7269e7ce257fbe2316bb6f5fc15ea4cd1ffc0403abb6a2c751ca9aba184/3aKHP/prts-mcp"
---

# PRTS MCP Server

**Language / 语言：** [English](#english) | [中文](#中文)

---

## English

An MCP Server for [Arknights](https://www.arknights.global/) fan creation (同人创作) AI agents. Powered by the [PRTS Wiki](https://prts.wiki) MediaWiki API and auto-synced operator game data, it gives any MCP-compatible client — Claude Desktop, Claude Code, Chatbox, and more — live access to lore, operator archives, and voice lines from the world of Terra.

### Implementation and Release Lines

Starting with 3.x, PRTS-MCP is unified into a single native Rust implementation at the repository root, with its C regular-expression engine statically linked into prebuilt binaries. All game-data queries, Wiki requests, and MCP protocol handling run in Rust:
