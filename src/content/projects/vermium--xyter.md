---
repo: "vermium/xyter"
name: "xyter"
description: "A multi purpose Discord bot written in TypeScript with Discord.js"
readmeQualityOk: true
url: "https://github.com/vermium/xyter"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["discord"]
stars: 21
forks: 7
openIssues: 1
closedIssues: 188
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2022-02-26T22:31:49Z"
lastCommitAt: "2026-12-12T20:46:25Z"
lastReleaseAt: "2022-12-13T17:21:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 60
maintainers: ["vermium"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/463982692/81140aac-d575-4b08-8f78-2ffff9651601"
discussionCount: 3
---

# Xyter

A multi-purpose Discord bot written in TypeScript with Discord.js. Server owners turn features on themselves.

Xyter is free software under the GPL. You can self-host it or use the instance hosted by [Zyner](https://zyner.org).

Linux is the supported platform. Global settings come from the environment. Per-server settings are changed in Discord with `/settings`.

## Commands

- **Credits:** balance, gift, top, work, and daily, weekly, and monthly bonuses. Server staff can give, take, set, and transfer credits with `/manage`.
- **Quotes:** post a saved quote. Configure the channel with `/settings`.
- **Reputation:** check and repute. Reputation is global for that bot instance, not per server.
- **Moderation:** prune.
- **Fun:** meme.
- **DNS:** look up a domain or IP.
- **Utils:** about and avatar.

## Installation

You need a Discord bot token and a PostgreSQL database. The only database setting is `XYTER_DATABASE_URL`. Copy `.env.example` to `.env` and fill in the token, the client id, and that URL. Write the URL out in full. Compose does not expand `${...}` inside `env_file` values.
