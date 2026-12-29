---
repo: "hoaj/site-cli-creator"
name: "site-cli-creator"
description: "Turn the calls a website makes into a plugin of CLI skills (and MCP servers) for coding agents, with Drift checks and a feedback loop"
readmeQualityOk: true
url: "https://github.com/hoaj/site-cli-creator"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 10
forks: 1
openIssues: 3
closedIssues: 152
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-31T08:51:43Z"
lastCommitAt: "2026-12-29T17:49:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 61
maintainers: ["hoaj"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc02188f7735924e2b3954c56cb6fd7b14dea781a6c9cc19911291fd71fca2b4/hoaj/site-cli-creator"
---

# site-cli-creator

Give your coding agent commands for a website that has no API. You show it a task once in Chrome, and it builds a plugin that you own.

Many websites have no API, so an agent has to open a browser and click its way through. That is slow. But a website's own pages already fetch their data with calls behind the scenes. site-cli-creator records those calls while you do a task, and turns them into a small command-line program (a CLI) that your agent can run directly.

You get a plugin in your own GitHub repo, with one command per task. The same program is also an [MCP](https://modelcontextprotocol.io) server, so other AI apps can use the commands too. It works with Claude Code, Codex, GitHub Copilot CLI and Cursor.

## See it work

[totalkredit](https://github.com/hoaj/totalkredit-plugin) is a plugin made with site-cli-creator. It reads today's mortgage bond prices from a Danish lender's website. Abridged:
