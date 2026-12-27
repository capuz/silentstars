---
repo: "sprintberlin/openclaw-cliq"
name: "openclaw-cliq"
description: "SprintCX OpenClaw Channel Plugin for Zoho Cliq — bot-per-agent, markdown conversion, streaming, multi-message chunking, group chat support"
readmeQualityOk: true
url: "https://github.com/sprintberlin/openclaw-cliq"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 10
forks: 0
openIssues: 7
closedIssues: 224
watchers: 0
contributors: 15
recentReleases: 0
createdAt: "2026-07-04T12:22:00Z"
lastCommitAt: "2026-12-27T15:40:41Z"
lastReleaseAt: "2026-08-20T10:30:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 49
maintainers: ["marabelliniberlin", "sprintberlin", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c5acc4127375fade6a3f7a6c3a8dcb064067a04d6dab3a967e668baff4a8b75/sprintberlin/openclaw-cliq"
---

Connect your OpenClaw agent to <a href="https://www.zoho.com/cliq/"><b>Zoho Cliq</b></a> —
  reply to DMs and channel @mentions as a native bot, with block-streaming live-edit,
  cards, buttons, and message actions.

---

## ⚡ Quick start

Get a bot answering **DMs** in four steps (channel @mention replies add one OAuth step — see [Setup guide](#setup-guide) below):

1. **Create a Cliq bot** — Zoho Cliq → *Bots* → *Create Bot*. Note the **Bot Unique Name** (`botId`, not the internal `b-...` bot ID) and display name.
2. **Get OAuth credentials** — [Zoho API Console](https://api-console.zoho.com) ([use your data center's domain](#data-centers)) → *Self Client* → note **Client ID** + **Client Secret**.
3. **Install & configure**
   ```bash
   openclaw plugins install clawhub:@sprintcx/openclaw-cliq
    openclaw setup            # pick "Zoho Cliq" — the guided flow writes, validates, and reports the account config
   ```
4. **Wire the webhook** — paste the [Deluge handler](#5-deluge-webhook-handler) into the bot's Message/Mention handlers, pointing at `https://<your-gateway>/cliq/webhook`.
