---
repo: "ziixiix/tg-two-way-bot"
name: "tg-two-way-bot"
description: "Telegram two-way bot (can be used for customer service) — Cloudflare Worker version: user private chats are forwarded to admin group topics, with two-way replies, edit and reaction sync, human verification and CAS anti-spam, automatic blocking and keyword blocking."
originalDescription: "Telegram 双向机器人（可用作客服） — Cloudflare Worker 版：用户私聊转发到管理群话题，双向回复、编辑/表情回应同步、人机验证/CAS防广告，自动封禁与屏蔽词。 Telegram two-way robot (can be used as customer service) - Cloudflare Worker version: users' private chat forward to management group topics, two-way reply, editing/emoji response synchronization, human-computer verification/CAS anti-advertising, automatic blocking and blocking words."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ziixiix/tg-two-way-bot"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 20
forks: 7
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-28T15:23:15Z"
lastCommitAt: "2026-12-27T15:28:10Z"
lastReleaseAt: "2026-12-27T15:29:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 49
maintainers: ["ziixiix"]
openGraphImageUrl: "https://opengraph.githubassets.com/b23a0fc570724fa5657dca1b6d34820e3ef50b05bb90b70df2123c1395810678/ziixiix/tg-two-way-bot"
---

[Simplified Chinese](https://github.com/ziixiix/tg-two-way-bot/blob/HEAD/README.md) | [English](https://github.com/ziixiix/tg-two-way-bot/blob/HEAD/README_EN.md)

# TG Two-Way Bot — Telegram Two-Way Customer Service Bot

Author: TG [@ziixiix](https://t.me/ziixiix)

A two-way contact bot running on Cloudflare Workers. Users send messages to the bot in private chat, and the messages are automatically forwarded to your management group, with each user getting their own separate topic. You reply directly in the topic, and the user receives the bot's reply, just like chatting with a real customer service agent. Suited to customer service, submissions, contacting the site owner, and similar scenarios where you want people to be able to reach you without exposing your personal account.

No server needed; the Cloudflare free tier is enough.
