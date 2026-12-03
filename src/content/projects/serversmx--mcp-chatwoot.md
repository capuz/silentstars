---
repo: "serversmx/mcp-chatwoot"
name: "mcp-chatwoot"
description: "MCP Server for Chatwoot - Manage conversations, contacts, messages via Model Context Protocol"
readmeQualityOk: true
url: "https://github.com/serversmx/mcp-chatwoot"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 7
forks: 5
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-02-16T00:11:54Z"
lastCommitAt: "2026-12-03T02:59:36Z"
lastReleaseAt: "2026-12-03T02:59:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 100
undervaluedScore: 58
maintainers: ["RenatoAscencio"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3725b625d658127606c0c40b2dbf4b374343811cc385563529c7cd0100010d0/serversmx/mcp-chatwoot"
---

# mcp-chatwoot

MCP (Model Context Protocol) server for [Chatwoot](https://www.chatwoot.com/) — manage conversations, contacts, messages, agents, teams, and more through AI tools.

## Features

- **156 tools** covering Chatwoot's Application, Public, Platform, Enterprise, and Help Center APIs
- **Modular buckets**: Each API group is opt-in with environment flags
- **Multi-account**: All tools accept an optional `account_id` to target any account
- **Dual transport**: STDIO (Claude Desktop, Claude Code) and Streamable HTTP at `/mcp` (remote access)
- **Credential filtering**: tokens, secrets and channel credentials returned by Chatwoot are stripped before they reach the model
- **Docker ready**: Multi-stage build with health checks
- **Session management**: Multi-session HTTP with automatic cleanup
- **Safe mode**: Block destructive operations at both Application and Platform API levels
- **Tested**: Vitest + nock with 381 tests, run in CI on Node 20 and 22
