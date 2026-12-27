---
repo: "seedcord/seedcord"
name: "seedcord"
description: "The TypeScript framework and library for making Discord bots, typed end to end. It works both over the gateway and with http interactions."
readmeQualityOk: true
url: "https://github.com/seedcord/seedcord"
homepage: "https://seedcord.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["bot", "discord", "discord-bot", "discordjs", "framework", "nodejs", "typescript", "gateway", "http", "interactions"]
stars: 40
forks: 8
openIssues: 11
closedIssues: 84
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2025-07-14T20:25:42Z"
lastCommitAt: "2026-12-27T18:21:53Z"
lastReleaseAt: "2026-09-14T03:25:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 60
maintainers: ["materwelonDhruv", "Kathund", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d7e213983a6fcec0ae58fdf4cb1d09058b92580dedf51d820900189cae4cd87/seedcord/seedcord"
fundingLinks: ["GITHUB:https://github.com/materwelonDhruv"]
discussionCount: 0
---

seedcord is the TypeScript framework for Discord bots, typed end to end. Commands, events, components, checks, lifecycle, and plugins all come with it. The compiler rejects a wrong route or option name, lint rules catch the mistakes that still compile, and seedcord's errors say what went wrong, where, and how to fix it. That makes a seedcord bot hard to get wrong, by hand or with [your coding agent](#agents).

You can build two kinds of bots with seedcord, and each one runs on its own package, called a transport. A gateway bot runs on `@seedcord/gateway`, which holds a websocket connection to Discord through the discord.js client and gets message, member, voice, and reaction events. An http bot runs on `@seedcord/http`, which answers the interaction requests Discord posts to your URL, on your own server or on Cloudflare Workers, without a discord.js dependency. You pick one when you scaffold. Handlers, checks, and the rest of the seedcord API work the same way on both. A handler gets discord.js objects on the gateway and raw payloads on http.
