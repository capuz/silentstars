---
repo: "qwwiwi/codex-cli-telegram-plugin"
name: "codex-cli-telegram-plugin"
description: "OpenAI Codex CLI as your personal agent in Telegram – a ready setup: autonomous work, parallel sessions, live status card, widgets, self-check. Built on the Codex app-server."
readmeQualityOk: true
url: "https://github.com/qwwiwi/codex-cli-telegram-plugin"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["ai-agent", "codex", "codex-cli", "openai", "telegram-bot"]
stars: 8
forks: 1
openIssues: 3
closedIssues: 15
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-25T23:51:30Z"
lastCommitAt: "2026-12-11T19:27:55Z"
lastReleaseAt: "2026-11-28T15:23:22Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 59
maintainers: ["qwwiwi", "PashaKrot", "jasonqween"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8c248a5131e1ec706977741e1486354105d120b3d18808b75295ccf45910693/qwwiwi/codex-cli-telegram-plugin"
---

# Codex CLI Telegram Plugin

> **Read in your language:** English (this page) · [**Русская версия →**](https://github.com/qwwiwi/codex-cli-telegram-plugin/blob/HEAD/README.ru.md)

> **По-русски:** личный агент OpenAI Codex в приватном чате Telegram, на вашем сервере и с вашим входом ChatGPT.

**Releases:** [GitHub releases](https://github.com/qwwiwi/codex-cli-telegram-plugin/releases) · current v0.6.3 · [release notes](https://github.com/qwwiwi/codex-cli-telegram-plugin/blob/HEAD/docs/releases/v0.6.3.md) · [v0.1.0 notes](https://github.com/qwwiwi/codex-cli-telegram-plugin/blob/HEAD/RELEASE_NOTES_v0.1.0.md) · [CHANGELOG.md](https://github.com/qwwiwi/codex-cli-telegram-plugin/blob/HEAD/CHANGELOG.md)

## Your own Codex agent in a private Telegram chat.

**A small Bun/TypeScript bridge between a Telegram bot and OpenAI Codex CLI.** It starts `codex app-server` (the JSON-RPC interface of Codex CLI) as a child process, forwards your messages to a Codex conversation and sends the answers back to the chat. One bot serves one owner, in a private chat, on your own server, with your own ChatGPT login.
