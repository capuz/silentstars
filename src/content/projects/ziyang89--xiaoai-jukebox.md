---
repo: "ziyang89/xiaoai-jukebox"
name: "xiaoai-jukebox"
description: "A shared song request station for the office and home: scan a QR code on your phone to request songs, and the XiaoAI speaker keeps playing. Zero-dependency single-file backend, local library plays instantly / vote to skip / like to jump the queue / request leaderboard / random radio / scheduled shutdown."
originalDescription: "办公室和家里的共享点歌台：手机扫码点歌，小爱音箱接着放。零依赖单文件后端，本地曲库秒播 / 投票切歌 / 点赞插队 / 点歌打榜 / 随机电台 / 定时关闭。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ziyang89/xiaoai-jukebox"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [75, 24]
topics: ["jukebox", "lan", "music", "nodejs", "qq-music", "speaker", "xiaomi", "zero-dependency", "home", "office"]
stars: 33
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-21T06:30:10Z"
lastCommitAt: "2026-12-26T12:00:46Z"
lastReleaseAt: "2026-12-11T07:06:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 80
undervaluedScore: 41
maintainers: ["ziyang89"]
openGraphImageUrl: "https://opengraph.githubassets.com/490efc5c8419cd0ad2dd82e05a4d293f071a2c1bd32b99b7b0c8ea69300e6bf0/ziyang89/xiaoai-jukebox"
fundingLinks: ["CUSTOM:https://github.com/ziyang89/xiaoai-jukebox#支持作者"]
---

# XiaoAI Song Request Station · XiaoAI Jukebox

> **A shared song request station for the office and home**: anyone who wants to hear music opens the web page on their phone and picks a track, and the XiaoAI speaker keeps playing.
> No npm dependencies, runs on Node.js 22, works directly in the browser, and a small always-on machine is enough to run it.

> 🍋 **Related: [QingningMusicEcosystem](https://github.com/ziyang89/QingningMusicEcosystem)**: a self-hosted music library suite that also supports handoff to XiaoAI speakers. It includes a Rust server (with a built-in web client) and clients for Windows, phone, tablet, TV, and car head units, with lossless direct playback, QR code login, playlists, and a Feiniu fnOS app package. Product introduction: <https://ziyang89.github.io/QingningMusicEcosystem/>

---

## Why this exists

One speaker, shared by a group: to play music, someone has to go connect Bluetooth, switching songs feels awkward to ask for, and if you forget to turn it off, it can blast all night.

The song request station does just one thing: **it moves control to a web page**. Scan to request, vote to skip, and it goes quiet automatically when the time comes.
