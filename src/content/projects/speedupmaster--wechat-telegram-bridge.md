---
repo: "SpeedupMaster/wechat-telegram-bridge"
name: "wechat-telegram-bridge"
description: "WeChat <-> Telegram bridge: one Telegram group per WeChat chat (agent-wechat + Telethon)"
originalDescription: "WeChat <-> Telegram bridge: one Telegram group per WeChat chat (agent-wechat + Telethon)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/SpeedupMaster/wechat-telegram-bridge"
homepage: "https://speedupmaster.github.io/wechat-telegram-bridge/"
language: "Python"
languages: ["Python"]
languagePcts: [81]
stars: 6
forks: 3
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-11-12T12:21:13Z"
lastCommitAt: "2026-12-25T03:56:54Z"
lastReleaseAt: "2026-12-01T01:52:24Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 73
maintainers: ["SpeedupMaster", "QQ-War", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/6735417aeba06b075bbf94fdafeff57aa1e4c15ed2ff0b3710208a0c83ef3d15/SpeedupMaster/wechat-telegram-bridge"
---

# wechat-telegram-bridge

**Private WeChat ↔ Telegram bidirectional bridge based on the MTProto protocol and a Telegram Mini App**

A self-hosted **WeChat ↔ Telegram bidirectional bridge service** built on [agent-wechat](https://github.com/thisnick/agent-wechat) and [Telethon](https://github.com/LonamiWebs/Telethon). Through a **direct MTProto connection**, it silently maps each WeChat private chat and group chat to a separate Telegram group (or topic). It also includes an **8-in-1 WeChat-style Telegram Mini App**, so you can send and receive WeChat messages with a near-native experience without leaving Telegram. It supports direct large file transfer, Moments, contacts, group management, favorites, and real-time audio and video calls, plus a built-in reader.
