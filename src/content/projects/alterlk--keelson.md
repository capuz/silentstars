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
languagePcts: [81]
topics: ["agent-harness", "ai-agent", "benchmark", "llm", "mcp", "python", "tool-calling", "cli", "coding-agent", "deepseek"]
stars: 2
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-09-11T05:58:32Z"
lastCommitAt: "2026-12-29T03:09:31Z"
lastReleaseAt: "2026-11-18T04:30:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 60
maintainers: ["ALTERLK"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7d570f8e9cbf56cbf1a16525d1857a3822166044c19a54d9f49ff1b12dc6d77/ALTERLK/keelson"
promoted: true
postedAt: "2026-12-28T01:05:44.705Z"
---

Keelson is a coding assistant with a Windows desktop app and a command-line version that runs on Windows, Linux, and macOS. It uses DeepSeek by default. At the start of each turn, it takes a snapshot of the project using a separate Git repository, so `/undo` can revert that turn's changes to project files, including files the Agent changed with PowerShell. After changing code, it runs the project's check commands on its own and states in its answer whether they passed.

The snapshot excludes files ignored by `.gitignore`, `node_modules`, virtual environments, and new files larger than 50 MB. Operations that have already been sent, such as network requests and database writes, cannot be undone. See [Safety and Undo](https://github.com/ALTERLK/keelson/blob/HEAD/docs/zh/safety.md).

You can watch two real recorded runs without installing anything or needing an API Key: [Undo file changes made with PowerShell](https://alterlk.github.io/keelson/?lang=zh&trace=04-undo-shell#/console) (24 seconds), and [Fix a failing test](https://alterlk.github.io/keelson/?lang=zh&trace=01-fix-failing-test#/console).
