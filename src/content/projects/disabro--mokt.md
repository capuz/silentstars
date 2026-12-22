---
repo: "disabro/mokt"
name: "mokt"
description: "Point at a card, a menu or a button on any site, and your AI agent takes it into your project with its styles and states. It also finds the same component in your code and checks the result. MCP server + skill for Claude Code and Codex."
readmeQualityOk: true
url: "https://github.com/disabro/mokt"
homepage: "https://mokt.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["gemini-cli-extension", "ai-agents", "chrome", "claude-code", "claude-code-plugin", "codex", "html", "mcp", "mcp-server", "screenshots"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-12-09T20:07:48Z"
lastCommitAt: "2026-12-22T10:38:05Z"
lastReleaseAt: "2026-12-22T04:10:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 46
maintainers: ["disabro"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1490397197/1b223d97-e18b-497d-a471-a2cd2b4d7f24"
---

# Mokt

**See it. Mokt it.** Like a card, a menu or a button on some site? Point at it. Your AI agent takes just that piece,
with its styles, fonts, hovers and open states, and brings it into your project.

## Point at it, don't describe it

When you describe an element in words, the agent has to find it first. Point at it instead:

1. In the [Mokt extension for Chrome](https://chromewebstore.google.com/detail/gdhdbaakknflhmckgbmiibojmapndmgh), click **Share with AI**.
2. Hover the element. If only a part of it is highlighted, press ↑ to take the block around it, then click.
3. Paste into your agent and add what you want: "take this card into my project", "make mine look like this".

The agent gets the page address and the exact element, so it goes straight there. You need both the extension and the
Mokt plugin or MCP server.

## Tested on ten models

Each model saved the same pricing card from GitHub as an HTML file with and without Mokt, two or three runs each so far.
A copy is exact when a script finds no difference from the live page in 10 checks.
