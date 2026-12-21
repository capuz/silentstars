---
repo: "GenshinplayerDom/bilibili-downloader"
name: "bilibili-downloader"
description: "Bili Downloader · Dom: a Bilibili video/audio downloader (Windows client, Android, and Tampermonkey script) with a built-in local proxy, multi-threaded segmented acceleration, lossless DASH high-quality merging, and login to unlock higher quality levels. MIT License"
originalDescription: "哔哩下载器 · Dom — B站视频/音频下载器（Windows 客户端 + Android + 油猴脚本），内置本地代理、多线程分段加速、DASH 高清无损合并、登录解锁高清晰度。MIT License"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GenshinplayerDom/bilibili-downloader"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [74]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-25T07:08:38Z"
lastCommitAt: "2026-12-21T14:42:28Z"
lastReleaseAt: "2026-09-26T16:24:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 59
maintainers: ["GenshinplayerDom", "sun20101227", "dom"]
openGraphImageUrl: "https://opengraph.githubassets.com/db28d6490710c2b27173203a417687e7bf42c215df74c640eb380bfd0ba2844b/GenshinplayerDom/bilibili-downloader"
---

# Bili Downloader · GenshinplayerDom

A Bilibili video/audio downloader. The Windows version is built on Electron, the Android version uses a native WebView and a download bridge, and a Tampermonkey script is also included. Current version **1.10.0**.

> This project is open-sourced under the **MIT License**. Please keep the attribution “GenshinplayerDom” and follow the license terms.

## Key Features

- **Incremental updates**: Clicking “Download Update” inside the app downloads only the changed parts (`app.asar`, 0.9 MB in this version) instead of re-downloading the full 179 MB package. After downloading, click “Restart and Install” to automatically replace the files and restart. If the checksum doesn't match, the download is discarded and you are prompted to use the full installer instead. Insufficient permissions are handled by UAC elevation.
- **Five top-level channels**: Trending / Videos / Anime / Movies / **UP Hosts**. UP Hosts sits at the same level as Anime and Movies; it is a separate channel, not nested inside Anime.
- **Recommendations that change on every launch**: Trending items are deduplicated across restarts.
