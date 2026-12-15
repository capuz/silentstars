---
repo: "Gldywn/gatekeeper"
name: "gatekeeper"
description: "The database harness for AI agents. Stop gambling with your production database."
readmeQualityOk: true
url: "https://github.com/Gldywn/gatekeeper"
homepage: "https://www.trygatekeeper.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["ai-agents", "beekeeper-studio", "claude", "database", "developer-tools", "guardrails", "human-in-the-loop", "llm", "mcp", "model-context-protocol"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-08-20T07:48:21Z"
lastCommitAt: "2026-12-15T14:57:38Z"
lastReleaseAt: "2026-12-09T17:16:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 61
maintainers: ["Gldywn", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1340429552/91b67e50-754a-4c0c-a154-3ae403e0b303"
---

Gatekeeper is a database harness for AI agents. A coding harness like Claude Code checks the commands an agent runs. Gatekeeper checks the queries it sends to your database.

An agent proposes a query over MCP. Gatekeeper classifies it and checks it against the mode you armed. The query runs once you approve it, or once Auto mode approves an eligible read. It runs on the connection [Beekeeper Studio](https://www.beekeeperstudio.io) already holds, and the rows go back to the agent. The agent never holds your database credentials.

Turn on **Auto mode** and eligible reads run without a click. Writes always wait for you.

https://github.com/user-attachments/assets/36c61ec8-fd89-44d4-8a2d-05719751079b

## How it works

An agent connected straight to a database over MCP, with its SQL calls preapproved, can run whatever its database role allows. Gatekeeper adds a decision in between, so a query runs only after Gatekeeper has checked it and you or Auto mode have approved it.
