---
repo: "GoldStart5/Kodi-Game-Launcher"
name: "Kodi-Game-Launcher"
description: "Transform Kodi into a powerful frontend for your PC game library."
readmeQualityOk: true
url: "https://github.com/GoldStart5/Kodi-Game-Launcher"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-07-18T07:39:11Z"
lastCommitAt: "2026-12-01T23:53:54Z"
lastReleaseAt: "2026-10-23T13:47:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 39
maintainers: ["GoldStart5"]
openGraphImageUrl: "https://opengraph.githubassets.com/2253b034466b50cd854374a2b19ae6ae3503fb86de5c833e8d131f675f0d4bb8/GoldStart5/Kodi-Game-Launcher"
---

# Kodi Game Launcher

**Turn Kodi into a console-style front end for your PC games.**
Browse your library with descriptions and artwork, press play, and the game starts.

[**Install**](#-install) &nbsp;·&nbsp; [**How it works**](#-how-it-works) &nbsp;·&nbsp; [**Addons**](#-addons) &nbsp;·&nbsp; [**Guides**](#-guides) &nbsp;·&nbsp; [**Updates**](#-updates)

---

## ✨ Highlights

| | |
|---|---|
| 🎮 **Any game, any store** | Steam, Epic, GOG, emulators and standalone games. A Windows shortcut decides what runs. |
| 🖼️ **Rich library** | Descriptions from IGDB and artwork from SteamGridDB: posters, fanart, logos and more. |
| 🚀 **Launch from Kodi** | Press play and the game starts, with a fullscreen fanart splash while it loads. |
| 🔄 **Automatic updates** | Install the repository once and Kodi keeps every addon up to date. |

## 🧭 How it works

| 1. Organise | 2. Scrape | 3. Play |
|:---:|:---:|:---:|
| Give each game a folder with a `Play.avi` and a `.lnk` shortcut. | The scraper adds each game to your Kodi library with metadata and artwork. | The launcher sees `Play.avi`, shows the splash and starts the shortcut. |

```
Games\
  Hades\
    Play.avi
    Hades.lnk
```
