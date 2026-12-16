---
repo: "Pt74bsx/discordjs-typescript-bot-template"
name: "discordjs-typescript-bot-template"
description: "Production-oriented Discord.js + TypeScript bot template with modular commands, automatic discovery, strict tooling, tests, CI/CD and security."
readmeQualityOk: true
url: "https://github.com/Pt74bsx/discordjs-typescript-bot-template"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["bot-template", "discord", "discord-bot", "discord-js", "discordjs-template", "nodejs", "open-source", "slash-commands", "typescript"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-09-24T19:35:57Z"
lastCommitAt: "2026-12-16T09:08:22Z"
lastReleaseAt: "2026-09-24T19:54:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 47
undervaluedScore: 15
maintainers: ["Pt74bsx"]
openGraphImageUrl: "https://opengraph.githubassets.com/9294e9dfed9e320ace16365f183b4c6090a57f8e3a630f938e43718d38184232/Pt74bsx/discordjs-typescript-bot-template"
---

# Discord.js TypeScript Bot Template

[Lire la documentation en français](https://github.com/Pt74bsx/discordjs-typescript-bot-template/blob/HEAD/README.fr.md)

A Discord.js v14 starter with strict TypeScript and automatic slash command discovery. It includes `/ping` to test your setup and `/clear` as a moderation example.

## Run your first command

1. Install **Node.js 24 LTS (24.17 or later)**. If you use nvm, run `nvm install` and `nvm use` from the repository directory.
2. Create an application in the [Discord Developer Portal](https://discord.com/developers/applications). Copy the **Application ID** from **General Information** and the token from **Bot**. Under **Installation**, configure **Guild Install** with the `bot` and `applications.commands` scopes, then use the install link to add the bot to a server you can manage.
3. Clone the repository and install dependencies.

   ```sh
   git clone https://github.com/Pt74bsx/discordjs-typescript-bot-template.git
   cd discordjs-typescript-bot-template
   npm ci
   cp .env.example .env
   ```
