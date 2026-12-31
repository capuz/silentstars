---
repo: "xsrazy/Discord-Bot"
name: "Discord-Bot"
description: "Discord Bot: Type and Delete Messages"
readmeQualityOk: true
url: "https://github.com/xsrazy/Discord-Bot"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["automation", "discord", "python", "requests", "self-bot"]
stars: 8
forks: 7
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2023-01-22T23:38:03Z"
lastCommitAt: "2026-11-27T04:40:08Z"
lastReleaseAt: "2026-10-22T22:27:29Z"
status: "quiet"
tags: ["solo_builder", "hidden_gem", "funded", "fork_magnet"]
healthScore: 64
undervaluedScore: 81
maintainers: ["xsrazy"]
openGraphImageUrl: "https://opengraph.githubassets.com/99444432852d104b2a73aa514e9047a2d869182ae0e348613fa70e02806a769c/xsrazy/Discord-Bot"
fundingLinks: ["GITHUB:https://github.com/xsrazy", "BUY_ME_A_COFFEE:https://buymeacoffee.com/xsrazy", "KO_FI:https://ko-fi.com/xsrazy", "PATREON:https://patreon.com/Xsrazy", "CUSTOM:https://paypal.me/xsrazydev", "CUSTOM:https://sociabuzz.com/xsrazy", "CUSTOM:https://saweria.co/xsrazy", "CUSTOM:https://trakteer.id/xsrazy", "OPEN_COLLECTIVE:https://opencollective.com/xsrazy"]
postedAt: "2026-06-21T07:32:11.420Z"
---

# Discord Bot: Type and Delete Messages

A small Python script that automatically posts messages to a Discord channel and deletes them again on a timer, using a Discord user token. It picks a random line from a message list, sends it, waits, deletes it, and repeats.

## About

Discord Bot: Type and Delete Messages runs as a self-bot on a Discord user account. You give it a channel, a list of messages, and two timers: how long each message stays visible before it is deleted, and how long to wait before sending the next one. It then loops on its own until you stop it.

## Features

- Sends a random message from `message.txt` (one message per line) to a chosen channel
- Deletes each sent message automatically after a delay you set
- Continuous loop with a configurable send interval
- Interactive terminal setup: channel ID, delete delay, and send interval are asked at startup
- Runs on a PC or on Android through Termux
