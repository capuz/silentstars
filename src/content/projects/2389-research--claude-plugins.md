---
repo: "2389-research/claude-plugins"
name: "claude-plugins"
description: "28 plugins and MCP servers for Claude Code — TDD, multi-agent orchestration, iterative refinement, binary RE, structured decisions. Install any skill in one command."
readmeQualityOk: true
url: "https://github.com/2389-research/claude-plugins"
homepage: "https://2389.ai/research/products/skills-marketplace/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
topics: ["agentic", "ai-agents", "ai-coding", "anthropic", "claude", "claude-code", "claude-code-plugin", "claude-code-plugins", "claude-code-skills", "developer-tools"]
stars: 112
forks: 11
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2025-10-15T16:54:23Z"
lastCommitAt: "2026-12-17T22:59:48Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 49
maintainers: ["harperreed", "github-actions[bot]", "detour1999"]
openGraphImageUrl: "https://opengraph.githubassets.com/b380bef46980a808e0aad7c65de15f4f1d73b6bbefc8b233029212bc11b0cfa1/2389-research/claude-plugins"
discussionCount: 0
---

# 2389 Research Claude Code Plugin Marketplace

37 plugins and MCP servers for Claude Code — parallel exploration, iterative refinement, binary reverse engineering, structured decision-making, and more.

Built by the team at [2389](https://2389.ai). These are the tools we use every day.

**Browse the marketplace:** https://skills.2389.ai

## Quick Start

Install any plugin in **any agent** (Claude Code, Cursor, Codex, …) with [vercel-labs/skills](https://github.com/vercel-labs/skills):

```bash
npx skills add 2389-research/simmer
```

Or natively in Claude Code:

```bash
# Add the marketplace, then install any plugin
/plugin marketplace add 2389-research/claude-plugins
/plugin install simmer@2389-research
```

> The 4 MCP servers (journal, socialmedia, slack-mcp, agent-drugs) install via Claude Code only — they ship no skills for npx.
