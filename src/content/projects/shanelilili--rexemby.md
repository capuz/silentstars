---
repo: "shanelIlIlI/rexemby"
name: "rexemby"
description: "Rex audio module to Emby/Subsonic/Audiobookshelf server"
originalDescription: "Rex 音频模块转 Emby/Subsonic/Audiobookshelf 服务端"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/shanelIlIlI/rexemby"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-27T08:38:31Z"
lastCommitAt: "2026-12-28T13:28:31Z"
lastReleaseAt: "2026-12-27T09:45:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 51
maintainers: ["shanelIlIlI"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d8d2b8a53e95044c182b026d4ccfe5954257c8abbb1327c206fb20a99cd728d/shanelIlIlI/rexemby"
---

# RexEmby

Server that turns Rex's audio module into an Emby / Navidrome (OpenSubsonic) / Audiobookshelf server. Music, audiobooks, and podcasts are browsed and played natively within Rex, with no need to switch modules.

The code is written from scratch; the panel layout draws on the layout approach of the short-drama FAKEMBY project.

## Features

- Music: xn·Music, 58 categories in a row, one library per row, sorting consistent with the module; aggregates 网易 / QQ / 酷我 / 酷狗 / 咪咕 / 汽水 / B站 / YouTube / Spotify / Apple Music
- Audiobooks: 番茄畅听, 喜马拉雅, 听友FM, 悦听吧, 275听书, 猫耳FM, one row per platform, with categories and continue listening
- Podcasts: xn·播客 (Apple Podcasts directory + RSS episodes)
- Three APIs at the same address: Emby, Navidrome Subsonic, Audiobookshelf
- Playback: URL caching, next-track / next-episode prefetch, autoplay, cover caching, favorites, synced lyrics (Subsonic / Emby lyrics endpoints)
- Download cache: played songs/chapters are downloaded in the background to the server's local storage (default cap 2GB, adjustable and clearable in the panel), and replays use the local file
- Resume-playback sync: progress is stored server-side, so Emby / Navidrome /…
