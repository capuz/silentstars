---
repo: "ship24/ship24-ai-plugin"
name: "ship24-ai-plugin"
description: "Ship24 plugin for AI coding agents: skills, integration reviewer and Tracking MCP server for Claude Code, Cursor, Codex, Copilot and Gemini CLI."
readmeQualityOk: true
url: "https://github.com/ship24/ship24-ai-plugin"
homepage: "https://docs.ship24.com/integrate-with-ai"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-skills", "claude-code-plugin", "codex-plugin", "cursor-plugin", "gemini-cli-extension", "mcp", "ship24", "shipment-tracking", "tracking-api"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-09-09T07:29:06Z"
lastCommitAt: "2026-12-18T09:53:23Z"
lastReleaseAt: "2026-12-14T03:59:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 60
undervaluedScore: 18
maintainers: ["ship24"]
openGraphImageUrl: "https://opengraph.githubassets.com/61b687a93d6d5ac4ac382d454772a82bba188b01f67e59c47295539a028a7f7e/ship24/ship24-ai-plugin"
---

# Ship24 AI plugin

Official [Ship24](https://www.ship24.com) plugin for AI coding agents. It bundles eight skills, one review
agent and the hosted Ship24 Tracking MCP server so that Claude Code, Cursor, OpenAI Codex, GitHub Copilot,
Gemini CLI and any Agent Skills-compatible tool can integrate the
[Ship24 Tracking API](https://docs.ship24.com) correctly and track parcels across 2,500+ carriers.

Everything in the skills traces back to [docs.ship24.com](https://docs.ship24.com), the public OpenAPI spec or
the official [`ship24` Node SDK](https://github.com/ship24/ship24-node), plus a short list of facts verified in
Ship24's implementation (see [CONTRIBUTING](https://github.com/ship24/ship24-ai-plugin/blob/HEAD/CONTRIBUTING.md)). Endpoint and schema tables are generated from
the spec and checked in CI, so they do not drift.
