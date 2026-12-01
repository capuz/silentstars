---
repo: "z-mio/judgment-bot"
name: "judgment-bot"
description: "Clash Jiaji Douyin: a simple, practical Telegram group-entry verification bot"
originalDescription: "夹击妹抖 | 简单实用的 Telegram 入群验证 Bot"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/z-mio/judgment-bot"
homepage: "https://t.me/Shirai_Kuroko_Bot"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["bot", "telegrambot"]
stars: 26
forks: 4
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-07-24T10:50:22Z"
lastCommitAt: "2026-12-01T09:04:27Z"
lastReleaseAt: "2026-07-30T06:10:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 66
maintainers: ["z-mio", "root3315"]
openGraphImageUrl: "https://opengraph.githubassets.com/93671373e6da6a5eaa5ce1ecbe5dc8c6517a3ff4c7ea4b85649fc81bbe96fb24/z-mio/judgment-bot"
---

# 🛡️ Telegram's Disciplinary Committee

**A simple and practical Telegram group-entry verification bot**

**简体中文** · [English](https://github.com/z-mio/judgment-bot/blob/HEAD/README.en.md) · [日本語](https://github.com/z-mio/judgment-bot/blob/HEAD/README.ja.md) · [Русский](https://github.com/z-mio/judgment-bot/blob/HEAD/README.ru.md)

---

## ✨ Features

- 🧩 **Group entry verification**: New members are first muted. By default, they must click after 🥵 changes to 😀 to complete verification. After configuring Cloudflare Turnstile, verification automatically switches to a human-verification Telegram Mini App that opens directly within the group. On timeout or wrong click, the member is temporarily kicked for 1 minute. Admins can also click ✅ / ❎ to handle cases manually.
- 🏷️ **Failure marking**: Users who fail or time out verification are marked for 30 days. Messages they send during this period are automatically deleted until they pass verification again.
- 🔨 **Community assistance strike**: Members who have been in the group for 30 days or more can use `/kick` to deal with newly joined spam accounts.
