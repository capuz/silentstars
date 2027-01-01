---
repo: "kernoeb/telegramusic"
name: "telegramusic"
description: "Telegram bot and Mini App to search and download music from Deezer, YouTube and SoundCloud (Docker)"
readmeQualityOk: true
url: "https://github.com/kernoeb/telegramusic"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [72, 25]
topics: ["deezer", "deezer-api", "youtube", "python", "telegram-bot", "docker", "telegram", "flac", "mp3", "soundcloud"]
stars: 99
forks: 57
openIssues: 0
closedIssues: 8
watchers: 6
contributors: 4
recentReleases: 0
createdAt: "2020-09-27T08:46:52Z"
lastCommitAt: "2027-01-01T11:42:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 93
undervaluedScore: 40
maintainers: ["kernoeb"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e4fa809b1611dac7c16fed736d5fcce02fdde9e4f592dbf25220de584308f09/kernoeb/telegramusic"
fundingLinks: ["GITHUB:https://github.com/kernoeb", "KO_FI:https://ko-fi.com/kernoeb"]
---

Telegramusic

> **Warning**
>
> For educational purposes only. Downloading from Deezer is against **Deezer's terms of service**.

## What it does

- Search Deezer from any chat with inline mode, then download a track or a whole album.
- Search, preview and browse albums in an optional [Mini App](#mini-app) opened from the bot.
- Send a Deezer, YouTube or SoundCloud link to the bot to get the audio file.
- Files come with tags and album art. FLAC is available with Deezer Premium.

  &nbsp;

## Quick start

You need 2 tokens:

1. A Deezer `arl` cookie. See [how to find your Deezer ARL cookie](https://github.com/nathom/streamrip/wiki/Finding-Your-Deezer-ARL-Cookie).
2. A Telegram bot token from [BotFather](https://t.me/botfather). In BotFather, also turn on **Inline Mode** for your bot.

Create a `token.env` file next to `docker-compose.yml`:

```dotenv
DEEZER_TOKEN=your_arl_cookie
TELEGRAM_TOKEN=123456789:ABCDEFGHIJKLMNOPQRSTUVWXYZ
BOT_LANG=en
```

Then start the bot with [Docker](https://docs.docker.com/engine/install/):

```bash
./update.sh
```

This pulls the latest code, builds the image and starts the container. Run it again to update the bot.
