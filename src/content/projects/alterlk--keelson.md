---
repo: "ALTERLK/keelson"
name: "keelson"
description: "Coding agent with a Windows desktop app and a cross-platform CLI. /undo also reverts files changed by shell commands."
originalDescription: "Coding agent with a Windows desktop app and a cross-platform CLI. /undo also reverts files changed by shell commands."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ALTERLK/keelson"
homepage: "https://alterlk.github.io/keelson/"
language: "Python"
languages: ["Python"]
languagePcts: [80]
topics: ["agent-harness", "ai-agent", "benchmark", "llm", "mcp", "python", "self-evolving", "tool-calling", "cli", "coding-agent"]
stars: 2
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-09-11T05:58:32Z"
lastCommitAt: "2026-12-27T16:03:34Z"
lastReleaseAt: "2026-11-18T04:30:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 53
maintainers: ["ALTERLK"]
openGraphImageUrl: "https://opengraph.githubassets.com/4efd50a883bebac460cfc654e10d3f2f4db97fe5b07555d527f5ae343365110c/ALTERLK/keelson"
promoted: true
---

Keelson is a coding assistant for Windows, with a desktop version and a command-line version, using DeepSeek by default. At the start of each turn, it takes a snapshot of the project files in a separate Git repository, so `/undo` can restore all the changes from that turn, including files the Agent changed with PowerShell. After changing code, it runs the project's check commands on its own and marks in the answer whether they passed.

Undo only covers files. Operations that have already been sent, such as network requests and database writes, cannot be undone. See [Safety and Undo](https://github.com/ALTERLK/keelson/blob/HEAD/docs/zh/safety.md) for details.

You can watch two real recorded replays without installing or needing an API key: [Edit files with PowerShell, then undo](https://alterlk.github.io/keelson/?lang=zh&trace=04-undo-shell#/console) (24 seconds), and [Fix a failing test](https://alterlk.github.io/keelson/?lang=zh&trace=01-fix-failing-test#/console).
