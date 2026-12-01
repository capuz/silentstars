---
repo: "siropkin/chrome-bridge"
name: "chrome-bridge"
description: "Open-source CLI bridge for shell-capable AI agents to work in existing Chrome tabs. Local Node server, no third-party runtime dependencies, scoped snapshots, and visible action feedback."
readmeQualityOk: true
url: "https://github.com/siropkin/chrome-bridge"
homepage: "https://chromewebstore.google.com/detail/chrome-bridge/kmhjlnokjigmnimgjjmiahlinjbcebkg"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [87]
topics: ["agentic", "ai-agents", "browser-automation", "browser-control", "chrome-extension", "claude-code", "deepseek", "kimi", "llm", "qwen"]
stars: 14
forks: 1
openIssues: 2
closedIssues: 62
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-08-31T15:44:22Z"
lastCommitAt: "2026-12-01T21:48:17Z"
lastReleaseAt: "2026-09-08T15:16:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 59
maintainers: ["siropkin"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1352585335/b2e9f750-2438-4807-b27e-ac679e791f2a"
discussionCount: 1
---

# chrome-bridge

**English** | [中文](https://github.com/siropkin/chrome-bridge/blob/HEAD/README.zh-CN.md)

A small, open-source CLI bridge for **shell-capable AI agents** to work in the Chrome you're already using: your open tabs, logged-in sessions and SSO. One Chrome extension connects to a local Node server and CLI with no third-party runtime dependencies. No separate browser or MCP server is required. Driven tabs show a 🟣 pill with the current action and its history.

Use it to inspect a page, check a user flow, fill a form, or investigate network and performance behavior. The bridge connection is local; **your chosen AI agent may send received page content to its model provider**. Existing-browser access and CLI automation are not exclusive to Chrome Bridge; [compare the trade-offs](#how-it-compares).

Claude Code through Amazon Bedrock, Google Cloud (Vertex), Microsoft Foundry or an API key? [Claude's own Chrome integration is off there](#claude-in-chrome-requires-a-claudeai-subscription); chrome-bridge works with any agent that can run a shell command.
