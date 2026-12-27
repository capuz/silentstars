---
repo: "shanelIlIlI/rexemby"
name: "rexemby"
description: "A server that exposes the Rex audio module to Emby, Subsonic, and Audiobookshelf clients"
originalDescription: "Rex 音频模块转 Emby/Subsonic/Audiobookshelf 服务端"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/shanelIlIlI/rexemby"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-27T08:38:31Z"
lastCommitAt: "2026-12-27T18:23:06Z"
lastReleaseAt: "2026-12-27T09:45:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["shanelIlIlI"]
openGraphImageUrl: "https://opengraph.githubassets.com/89d7f6ded238f5e91758c157647481637af882afd9f7f3c57575669e38c0c9fa/shanelIlIlI/rexemby"
---

# RexEmby

A server that exposes the Rex audio module to Emby / Navidrome (OpenSubsonic) / Audiobookshelf clients. Music, audiobooks, and podcasts can be browsed and played natively in Rex, without switching modules.

The code was written from scratch. The panel layout draws on the layout ideas of the short-drama module FAKEMBY.

## Features

- Music: xn·Music with 58 categories in one row per library, sorted consistently with the module. Aggregates 网易 (NetEase) / QQ / 酷我 (Kuwo) / 酷狗 (Kugou) / 咪咕 (Migu) / 汽水 (Soda) / B站 (Bilibili) / YouTube / Spotify / Apple Music
- Audiobooks: 番茄畅听, 喜马拉雅 (Ximalaya), 听友FM, 悦听吧, 275听书, 猫耳FM (Missevan). One row per platform, with categories and continue listening
- Podcasts: xn·播客 (Apple Podcasts directory + RSS episodes)
- Three APIs on one address: Emby, Navidrome Subsonic, and Audiobookshelf
- Playback: URL caching, preloading of the next song / next episode, autoplay, cover caching, favorites, synced lyrics (Subsonic / Emby lyrics endpoints)
- Download cache: songs and chapters are downloaded in the background to local server storage after playback (default limit 2GB, can be changed or cleared in the panel).
