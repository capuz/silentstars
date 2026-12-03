---
repo: "donkevlar/Bookshelf-Traveller"
name: "Bookshelf-Traveller"
description: "Fully featured self-hosted audiobookshelf discord bot."
readmeQualityOk: true
url: "https://github.com/donkevlar/Bookshelf-Traveller"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["discord-bot", "python3", "bot", "discord-py", "audiobook-player", "audiobooks", "docker", "unraid", "bookclub"]
stars: 37
forks: 5
openIssues: 2
closedIssues: 14
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-01-29T17:35:15Z"
lastCommitAt: "2026-12-03T02:53:08Z"
lastReleaseAt: "2024-07-20T04:42:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 38
maintainers: ["donkevlar"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/749940766/d7f2712b-4bbe-4072-ba3b-8ced28170cfa"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/donkevlar"]
---

# Bookshelf Traveller

A fully featured Audiobookshelf discord bot with playback and administrative functionality. Enjoy your travels! :)

You'll need to create your own discord application in order to do this. This is fairly straightforward; here is a guide:

[Create a Discord App - Getting Started](https://discord.com/developers/docs/getting-started#step-1-creating-an-app)

Make sure that you select all intents when setting up your bot and that you have created a URL to add it to your desired discord server.

**If you provide the `CLIENT_ID` environment variable, an invite link will be generated when the bot starts up for you. :)**

Note: To find the CLIENT_ID value, go to the discord developer portal, click on OAUTH2, and under client information you'll see the client id.

**Ownership by default will allow only you to control the bot. To disable this, use the env variable `OWNER_ONLY`.** 

**When using commands that use images, i.e. `/media-progress` or `/recent-sessions`, 
the server must use an `HTTPS` connection due to a requirement from discord's API. If not, no image will be generated.**
