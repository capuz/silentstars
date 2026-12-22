---
repo: "xalor888/Maodouchat"
name: "Maodouchat"
description: "Maodouchat: secure & lightweight Telegram/WeChat-style messenger (Android + Ktor server + Docker deployment)"
originalDescription: "Maodouchat: secure & lightweight Telegram/WeChat-style messenger (Android + Ktor server + Docker deployment)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xalor888/Maodouchat"
homepage: "https://chat.mdou.me"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [97]
topics: ["app", "application", "application-code", "chat-app", "chat-application", "chatapp"]
stars: 14
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-08T06:41:10Z"
lastCommitAt: "2026-12-22T20:13:13Z"
lastReleaseAt: "2026-08-20T19:23:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["xalor888"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1327488116/33b39ae0-1561-4d96-8204-afe3d9abaed5"
discussionCount: 0
---

# Maodouchat

Maodouchat（毛豆聊天）is an end-to-end encrypted Android instant messaging app: a Jetpack Compose client + Ktor backend. It covers one-on-one and group chats, moments (feeds), audio/video calls, Signal protocol E2EE, encrypted attachments, optional AI capabilities, and an admin console.

For the feature list and completeness, see [`docs/feature-inventory.md`](https://github.com/xalor888/Maodouchat/blob/HEAD/docs/feature-inventory.md); for the Bot API, see [`docs/bot-developer-api.md`](https://github.com/xalor888/Maodouchat/blob/HEAD/docs/bot-developer-api.md); for the external MCP Server, see [`docs/mcp-server.md`](https://github.com/xalor888/Maodouchat/blob/HEAD/docs/mcp-server.md).

## Tech Stack

| Layer | Technology |
|----|------|
| Client | Kotlin, Jetpack Compose, Room + SQLCipher, WorkManager |
| Real-time | WebSocket `/ws` + REST fallback |
| Encryption | libsignal-client (1:1 sessions + group Sender Key), attachments AES-256-GCM |
| Calls | WebRTC (1:1 + group mesh), TURN short-term credentials |
| Server | Ktor, Exposed, JWT, PostgreSQL |
| Deployment | Docker Compose (Caddy + Postgres + Redis + server) |
