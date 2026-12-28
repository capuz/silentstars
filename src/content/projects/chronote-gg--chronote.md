---
repo: "Chronote-gg/Chronote"
name: "Chronote"
description: "Record and transcribe conversations in Discord"
readmeQualityOk: true
url: "https://github.com/Chronote-gg/Chronote"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
stars: 5
forks: 0
openIssues: 97
closedIssues: 61
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2024-08-29T19:18:16Z"
lastCommitAt: "2026-12-28T13:50:56Z"
lastReleaseAt: "2026-12-02T07:23:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 86
undervaluedScore: 74
maintainers: ["BASIC-BIT", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf6f60717689b05e2c07e89cfd9af12f280f9bd59bf8ddd85fe0546a74adc4bb/Chronote-gg/Chronote"
---

# Chronote

A Discord bot that records voice meetings, transcribes them with OpenAI, generates notes, and posts results back to Discord. It also supports billing, tagging, dictionary terms for domain jargon, Notion export, and a static frontend.

[Add the bot to your server](https://discord.com/oauth2/authorize?client_id=1278729036528619633)

Supported meeting edits, imports, approved corrections and renames save the meeting record before updating existing Discord posts. The portal shows separate save and delivery status. See [delivery behavior](https://github.com/Chronote-gg/Chronote/blob/HEAD/docs/discord-delivery-outcomes.md#later-intentional-updates) for holds, retry limits and index-first rollout.

## Commands

- `/startmeeting`: Begin recording the meeting (audio + chat logs). You can also right-click yourself, Chronote, or someone in your voice channel and choose **Apps** -> **Start meeting**.
- `/autorecord`: Configure auto-recording for a server/channel.
- `/context`: Manage prompt context.
- `/dictionary`: Manage dictionary terms used in prompts.
- `/ask`: Ask questions over accessible meeting history (guild scope by default).
