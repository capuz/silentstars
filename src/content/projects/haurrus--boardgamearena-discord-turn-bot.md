---
repo: "Haurrus/BoardGameArena_Discord_Turn_Bot"
name: "BoardGameArena_Discord_Turn_Bot"
description: "Self-hosted Discord bot for Board Game Arena.  The bot watches public BGA tables in spectator mode, without cookies or BGA login, then posts a status message in Discord for each watched table."
readmeQualityOk: true
url: "https://github.com/Haurrus/BoardGameArena_Discord_Turn_Bot"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-03-27T16:23:15Z"
lastCommitAt: "2026-12-14T19:49:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 55
undervaluedScore: 30
maintainers: ["Haurrus"]
openGraphImageUrl: "https://opengraph.githubassets.com/b51b15a99fcbd66cdb7da0ba47829793da69b8801101a96fd87d9913704d1c39/Haurrus/BoardGameArena_Discord_Turn_Bot"
---

# BGA Discord self-host bot

[Version francaise](https://github.com/Haurrus/BoardGameArena_Discord_Turn_Bot/blob/HEAD/README.fr.md)

Self-hosted Discord bot for Board Game Arena.

The bot watches public BGA tables in spectator mode, through a dedicated BGA spectator account, then posts a status message in Discord for each watched table.

> **BGA login required.** Since December 2026, BGA redirects anonymous visitors of a game page to its login page. The bot therefore logs in with a BGA account you provide in `.env` (`BGA_USERNAME` / `BGA_PASSWORD`). Use a **dedicated account** created for the bot, never your personal account: automated access always carries a risk of sanctions on the account that is used.
