---
repo: "aozorae/muse-telegram-bridge"
name: "muse-telegram-bridge"
description: "Muse Relay · Connects Telegram with multiple Muse assistants on Cloudflare Workers. Supports private chat routing, group chat discussions, attachments, and smart group moderation."
originalDescription: "Muse Relay · 在 Cloudflare Workers 上连接 Telegram 与多个 Muse 助手。支持私聊分流、群聊讨论、附件和智能群管。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/aozorae/muse-telegram-bridge"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [81]
stars: 56
forks: 28
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-18T15:07:11Z"
lastCommitAt: "2026-12-28T14:37:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 15
maintainers: ["aozorae"]
openGraphImageUrl: "https://opengraph.githubassets.com/c24f4943028138cf628096fadd3f7c10af63e8b2a9b8ad62a348fe8b6a55d8f4/aozorae/muse-telegram-bridge"
---

Private chats automatically compress context, and group chats support multi-assistant discussions and smart group moderation.</p>

## Core Features

| Feature | How it works |
| --- | --- |
| Automatic private chat compression | A summary is generated automatically every 12 rounds of Q&A. On the 13th round follow-up, Muse receives both the summary and the 2 most recent rounds of original text. |
| D1 context storage | Private chat Q&A is encrypted and stored in Cloudflare D1, isolated by Muse, user, and topic. Follow-ups automatically load context from the past 24 hours. |
| Smart group moderation | Assign an on-duty Muse for each group and separately authorize message deletion, muting, or banning. Off by default. After binding a global account, you can also reply directly to a target message to issue moderation commands. |
| Multi-assistant discussion | Each group can choose @mention replies, free-form replies, or automatic discussions of 2 to 6 rounds. Participating Muse can see replies from other assistants in the same group and topic from the past 6 hours, up to 8 messages. |
