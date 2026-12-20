---
repo: "makigas/makibot"
name: "makibot"
description: "Bot de Discord para moderar y mejorar nuestra comunidad en línea."
readmeQualityOk: true
url: "https://github.com/makigas/makibot"
homepage: "https://makigas.github.io/makibot"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["discord-bot", "discord-js", "discord-server", "typescript", "makigas", "discord"]
stars: 24
forks: 6
openIssues: 5
closedIssues: 83
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2017-09-11T18:21:43Z"
lastCommitAt: "2026-12-20T14:54:27Z"
lastReleaseAt: "2020-05-01T19:57:04Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 74
undervaluedScore: 38
maintainers: ["codex", "virtual-danirod-makigas[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1231806937919f9e638e7d1b2215b41954d9bbe95c5f6c0351a029ba5d443697/makigas/makibot"
discussionCount: 5
---

# makibot

**makibot** is the Discord bot for the [makigas Discord server](https://www.makigas.es/discord). It is not stable enough and it probably doesn't contain the most useful commands right now, but it works.

## Requirements

- [Mise](https://mise.jdx.dev/) (recommended), which installs the project's
  Node.js and pnpm versions automatically.
- Node.js 20 and pnpm 12.29.0 when using a manual setup.
- A Discord application behaving as a bot.
- A Discord server to put the bot in.

## Setting up

### Create a bot

Register a Discord bot if you haven't. [Create a Discord app if you haven't done it yet](https://discord.com/developers/applications), then create a Bot for your application using the Bot tab in the application page.

To make the bot join your server, you can use the OAuth2 URL Generator in the OAuth tab of your application page. Check the "bot" checkbox in the "Scopes" section and play with the permissions in the Bot Permissions box. You should automatically see an URL to make the application join a server where you have appropiate rights.

To use this bot you will need to activate the "Server Member Intent" in the "Privileged Gateway Intents" in the "Bot" section.
