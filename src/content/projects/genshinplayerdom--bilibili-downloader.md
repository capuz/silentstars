---
repo: "GenshinplayerDom/bilibili-downloader"
name: "bilibili-downloader"
description: "哔哩下载器 · Dom: a Bilibili video/audio downloader (Windows client + Android + Tampermonkey script), with a built-in local proxy, multi-threaded segmented acceleration, lossless DASH high-definition merging, and login to unlock higher quality. MIT License"
originalDescription: "哔哩下载器 · Dom — B站视频/音频下载器（Windows 客户端 + Android + 油猴脚本），内置本地代理、多线程分段加速、DASH 高清无损合并、登录解锁高清晰度。MIT License"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/GenshinplayerDom/bilibili-downloader"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [76]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-25T07:08:38Z"
lastCommitAt: "2026-12-24T10:49:54Z"
lastReleaseAt: "2026-09-26T16:24:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 59
maintainers: ["GenshinplayerDom"]
openGraphImageUrl: "https://opengraph.githubassets.com/db28d6490710c2b27173203a417687e7bf42c215df74c640eb380bfd0ba2844b/GenshinplayerDom/bilibili-downloader"
---

# 哔哩下载器 · GenshinplayerDom

A Bilibili video/audio downloader. The Windows version is built on Electron, the Android version uses a native WebView and a download bridge, and a Tampermonkey userscript is also included. Current version **1.10.21**.

> This project is open-sourced under the **MIT License**. Please keep the attribution “GenshinplayerDom” and comply with the license terms.

## Key Features

- **Incremental updates**: Clicking the “下载更新” (Download update) button inside the app downloads only the changed parts (`app.asar`, on the order of 0.8 MB) instead of re-downloading the full 179 MB package. After the download, clicking “重启并安装” (Restart and install) automatically replaces the files and restarts the app. The sha256 is verified before and after replacement; on failure it rolls back automatically and shows a dialog explaining why. If permissions are insufficient, UAC elevation completes the update. When `api.github.com` is rate-limited or blocked, the app determines the version from the release page redirect and fetches the patch according to the naming convention.
- **Five top-level channels**: Trending / Videos / Anime / Movies / **UP hosts**.
