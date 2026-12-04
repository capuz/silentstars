---
repo: "lemonade-sdk/lemonade-vscode"
name: "lemonade-vscode"
description: "Use Lemonade LLM server with VS Code GitHub Copilot Chat"
readmeQualityOk: true
url: "https://github.com/lemonade-sdk/lemonade-vscode"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 28
forks: 14
openIssues: 6
closedIssues: 4
watchers: 1
contributors: 19
recentReleases: 0
createdAt: "2025-09-16T21:36:57Z"
lastCommitAt: "2026-12-04T20:30:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 53
maintainers: ["dawidmalina", "danielholanda", "BradleyMarie"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1d40958fbf89c503509642899738010ee9e7dd2913ac8f8857e65ec9742f75c/lemonade-sdk/lemonade-vscode"
---

# 🍋 Lemonade for GitHub Copilot

Lemonade allows you to use local LLMs on GitHub Copilot Chat!

## 🚀 Getting Started
1. Make sure [Lemonade](https://lemonade-server.ai/) is running
    * We recommend setting the context size to at least 32k by using the Lemonade tray or --ctx-size cli option.
1. Install the [Lemonade for GitHub Copilot](https://marketplace.visualstudio.com/items?itemName=lemonade-sdk.lemonade-sdk) extension
1. Open VS Code's chat interface, click the model picker, and click "Manage Models..."
1. Select "Lemonade" provider, confirm the server URL (defaults to `http://localhost:13305/api/v1`) and optional API key in the form
1. Choose a model (Qwen3-Coder-30B is a great start!)

You can now start chatting with your local LLM models! 🥳

> NOTE: Models appear only after a server has been added through the form above. Add one entry per Lemonade server to use several.
