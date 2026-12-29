---
repo: "DeibyGS/claudestat"
name: "claudestat"
description: "Real-time execution trace and cost intelligence for Claude Code"
readmeQualityOk: true
url: "https://github.com/DeibyGS/claudestat"
homepage: "https://www.npmjs.com/package/@statforge/claudestat"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["anthropic", "claude", "claude-code", "cli", "dashboard", "monitoring", "sqlite", "agentic-workflow", "ai-productivity", "anthropic-claude"]
stars: 34
forks: 4
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-28T17:42:41Z"
lastCommitAt: "2026-12-29T13:38:00Z"
lastReleaseAt: "2026-06-02T13:58:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 93
undervaluedScore: 43
maintainers: ["DeibyGS"]
openGraphImageUrl: "https://opengraph.githubassets.com/66e039aadb99a357aeec13ae6bf79e4ba6191411d327f7da27dece31afd0804c/DeibyGS/claudestat"
fundingLinks: ["GITHUB:https://github.com/DeibyGS"]
discussionCount: 1
---

# claudestat

**See what Claude Code and OpenCode are doing, and what it costs, while they run.**

A local dashboard, terminal trace and MCP server for your coding agents.

[Quick start](#quick-start) · [Dashboard](#dashboard) · [Quota guard](#quota-guard) · [MCP server](#mcp-server) · [Commands](#commands) · [Privacy](#privacy) · [FAQ](#faq)

## Quick start

Requires [Node.js 22.13+](https://nodejs.org) and [Claude Code](https://code.claude.com/docs) or [OpenCode](https://opencode.ai). Works on macOS, Linux and Windows.

```bash
npm install -g @statforge/claudestat
claudestat setup
```

Restart Claude Code, then open **http://localhost:7337**. Your next session shows up as it runs.

`setup` adds the Claude Code hooks and registers a background service that starts at login; it does not need sudo. To do it by hand, run `claudestat install` and then `claudestat start`.

> The package is `@statforge/claudestat`, with the scope.
