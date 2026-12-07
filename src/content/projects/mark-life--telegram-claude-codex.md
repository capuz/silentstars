---
repo: "Mark-Life/telegram-claude-codex"
name: "telegram-claude-codex"
description: "Telegram bot that runs Claude Code or OpenAI Codex on your VPS and streams responses back to chat. Supports project switching, sessions, voice, plan mode, and queues."
readmeQualityOk: true
url: "https://github.com/Mark-Life/telegram-claude-codex"
homepage: "https://andrey-markin.com/projects/telegram-claude"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai", "bun", "chatbot", "claude-code", "grammy", "groq", "telegram-bot", "typescript", "vps", "codex-cli"]
stars: 12
forks: 3
openIssues: 0
closedIssues: 20
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-15T10:59:52Z"
lastCommitAt: "2026-12-07T10:28:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 40
maintainers: ["Mark-Life"]
openGraphImageUrl: "https://opengraph.githubassets.com/af6003d4036829d23a46a4d1ef0431fc5b796e3ed0a652035439a0ea9e99201c/Mark-Life/telegram-claude-codex"
---

# Owner Telegram Bot

A private Telegram bot that runs [Codex](https://developers.openai.com/codex), [Claude Code](https://code.claude.com) or [pi](https://pi.dev) on your own server. You write to it in Telegram, the agent works in one directory on the machine, and the answer comes back to the chat.

- **One owner.** The user in `ALLOWED_USER_ID` gets full access. Other people get only what their tier allows, inside a sandbox.
- **One process.** Bun polls Telegram, so there is no webhook and no public port. Each run starts a `codex`, `claude` or `pi` child process.
- **One data directory.** SQLite, logs and backups live in `.data/`. Back up only that.

It also handles voice messages, forum topics, recurring tasks, reminders, group chats, and acting as your own Telegram account. See [docs/usage.md](https://github.com/Mark-Life/telegram-claude-codex/blob/HEAD/docs/usage.md).
