---
repo: "datumbrain/claude-code-privacy-guard"
name: "claude-code-privacy-guard"
description: "🛡️ Claude Code plugin that blocks prompts containing secrets, API keys, and PII before they reach Claude."
readmeQualityOk: true
url: "https://github.com/datumbrain/claude-code-privacy-guard"
homepage: "https://datumbrain.github.io/claude-code-privacy-guard/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["ai-safety", "claude-code", "claude-code-plugin", "developer-tools", "pii", "privacy", "secrets-detection", "security", "typescript"]
stars: 28
forks: 6
openIssues: 0
closedIssues: 42
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-10T05:09:52Z"
lastCommitAt: "2026-12-14T19:53:35Z"
lastReleaseAt: "2026-07-18T06:20:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 48
maintainers: ["fahadsiddiqui", "jesse-quinn"]
openGraphImageUrl: "https://opengraph.githubassets.com/63e789e91525b8aa186234d45784a141b649598a3a7b255a961d9de2705b801d/datumbrain/claude-code-privacy-guard"
---

# CCPG: Claude Code Privacy Guard

> 🛡️ Stops Claude Code from reading your secrets, not just from you typing them.

A privacy-first plugin for Claude Code. Coding agents don't only see what you type: they read files and run commands on their own, and one `cat .env` puts your credentials in the model's context. CCPG (Claude Code Privacy Guard) checks every path a secret can take - your prompts, the agent's tool calls, the files it reads, and the output it gets back. It **blocks** the leak before it reaches the AI, and when a secret turns up in a command's output anyway, it **redacts** it before Claude sees it. It keeps protecting in auto mode, where nobody is approving tool calls.

Every message it shows starts with `CCPG: Claude Code Privacy Guard`, so you always know which tool stopped something.
