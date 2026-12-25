---
repo: "websanya/slovobot-pro"
name: "slovobot-pro"
description: "A Telegram group bot that turns messages into quote stickers, tracks reputation and sums up the day."
originalDescription: "A Telegram group bot that turns messages into quote stickers, tracks reputation and sums up the day."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/websanya/slovobot-pro"
homepage: "https://websanya.github.io/slovobot-pro/"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["open-source", "postgresql", "quotly", "rust", "self-hosted", "stickers", "telegram-bot"]
stars: 5
forks: 4
openIssues: 2
closedIssues: 16
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-12-06T21:01:01Z"
lastCommitAt: "2026-12-25T10:57:43Z"
lastReleaseAt: "2026-12-11T15:47:32Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 80
maintainers: ["websanya", "imorte", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e723b5b39126997085f13c4a1417ea47b360c77136e134179192148db2e07886/websanya/slovobot-pro"
---

Open-source Telegram bot for group chats written in Rust (`teloxide` + PostgreSQL 19 + native rendering with `tiny-skia` / `cosmic-text` / `webp`). The original idea behind Slovobot and most of its mechanics belongs to [LuckyCoders](https://github.com/LuckyCoders); this open version is written in Rust and combines statistics, reputation, the **QuotLy** quote generator (`@QuotLyBot`), daily games and a Mini App in a single container.

## Features

`/help` opens a modular command catalog with quick-launch buttons, `/app` opens the 5-tab Mini App, `/settings` opens a private group settings panel in DMs, `/summary` repeats the last daily summary, and `/changelog` shows the version history. The bot's group messages that receive no interaction are automatically deleted after 7 minutes (the evening summary after 1 hour, and the command that triggered them after 20 seconds following the bot's last reply). Any reaction, reply or content button cancels the deletion. At 21:55 chat time, the bot may send the daily summary.
