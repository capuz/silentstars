---
repo: "xjuanfxx/ferry"
name: "ferry"
description: "Free, ultra-light download manager for Windows and Linux: fast multi-connection downloads, torrents, debrid services and video from websites. Browser extension for Chrome, Edge and Firefox. Rust + Slint, about 40 MB of RAM."
readmeQualityOk: true
url: "https://github.com/xjuanfxx/ferry"
homepage: "https://xjuanfxx.github.io/ferry/"
language: "Rust"
languages: ["Rust", "Slint"]
languagePcts: [67, 26]
topics: ["aria2", "download-manager", "rust", "slint", "windows", "bittorrent", "browser-extension", "chrome-extension", "debrid", "downloader"]
stars: 52
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-04T07:02:31Z"
lastCommitAt: "2026-12-25T03:45:11Z"
lastReleaseAt: "2026-12-10T06:22:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 70
undervaluedScore: 34
maintainers: ["xjuanfxx"]
openGraphImageUrl: "https://opengraph.githubassets.com/23b5e7dbfcf6bef24df036cfc8327b3b975102816134e01698135ede73ea6970/xjuanfxx/ferry"
fundingLinks: ["GITHUB:https://github.com/xjuanfxx", "KO_FI:https://ko-fi.com/xjuanfx", "LIBERAPAY:https://liberapay.com/xjuanfx"]
---

**Ferry** is a download manager for Windows and Linux that splits every file into up to 16 connections and takes over your browser's downloads, in about 40 MB of RAM and with no CPU while it waits. It's native Rust with a [Slint](https://slint.dev) interface drawn by the CPU (no WebView, no Electron). The downloading is done by [aria2-next](https://github.com/AnInsomniacy/aria2-next), running next to it.

## ✨ Features

### ⚡ Fast and resumable
Up to **16 connections per file**, with live speed, progress and time left. Unfinished downloads pick up where they stopped: Ferry saves them before the PC **sleeps, hibernates or shuts down**, and goes on by itself afterwards. A dropped connection is retried on its own, and anything that still fails retries in one click.

### 🌐 Takes over the browser
An extension for **Chrome, Edge, Brave, Vivaldi, Opera and Firefox** hands each download to Ferry with the site's cookies, so links that need you to be signed in still work. If Ferry is closed, it opens it in the tray. Right-click any link for *Download with Ferry*; small files or sites you choose can stay with the browser.
