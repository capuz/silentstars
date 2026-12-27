---
repo: "ALTERLK/keelson"
name: "keelson"
description: "A Windows coding assistant that can undo shell changes to project files. Replay a coding session, inspect test output and undo a turn from the desktop app or CLI."
originalDescription: "Windows 编码助手，可以撤销 Shell 对项目文件的改动。Replay a coding session, inspect test output and undo a turn from the desktop app or CLI."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ALTERLK/keelson"
homepage: "https://alterlk.github.io/keelson/"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["agent-harness", "ai-agent", "benchmark", "llm", "mcp", "python", "self-evolving", "tool-calling", "cli", "coding-agent"]
stars: 2
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-09-11T05:58:32Z"
lastCommitAt: "2026-12-27T13:42:02Z"
lastReleaseAt: "2026-11-18T04:30:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 52
maintainers: ["ALTERLK"]
openGraphImageUrl: "https://opengraph.githubassets.com/b60052cf45e246ef541fe28a8f9608a444819e1b492a73ed04667a0271bd67d6/ALTERLK/keelson"
promoted: true
---

**Can `/undo` revert changes when the agent edits files only with PowerShell?**

In this [24-second run replay](https://alterlk.github.io/keelson/?lang=zh&trace=04-undo-shell#/console), the agent first generates a report, backs up `stats.py`, and then adds a comment line to the original file. After undo, the comment is gone, and the backup and report are removed too. The replay does not require an API key.

Keelson is a Windows coding assistant with a desktop app and a command-line interface, and it uses DeepSeek by default. At the start of each turn, it takes a snapshot of the project files in a separate Git repository. You can see what it changed and which tests it actually ran, then decide whether to keep or undo the changes. Operations that have already been sent, such as network requests or database writes, cannot be reverted with snapshots.

[Download for Windows](#下载与安装) · [See how a failing test gets fixed](https://alterlk.github.io/keelson/?lang=zh&trace=01-fix-failing-test#/console) · [View undo scope](https://github.com/ALTERLK/keelson/blob/HEAD/docs/zh/safety.md)
