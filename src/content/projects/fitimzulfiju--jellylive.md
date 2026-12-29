---
repo: "FitimZulfiju/JellyLive"
name: "JellyLive"
description: "All-in-one Live TV, EPG Guide & VOD Jellyfin plugin supporting M3U, Xtream Codes & Stalker portals with TMDB metadata and custom OSD controls."
readmeQualityOk: true
url: "https://github.com/FitimZulfiju/JellyLive"
language: "JavaScript"
languages: ["JavaScript", "C#"]
languagePcts: [41, 38]
topics: ["epg", "iptv", "jellyfin", "jellyfin-plugin", "live-tv", "vod", "xtream", "android", "android-tv", "jetpack-compose"]
stars: 10
forks: 3
openIssues: 0
closedIssues: 7
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-07T03:46:27Z"
lastCommitAt: "2026-12-29T23:04:00Z"
lastReleaseAt: "2026-12-29T23:05:00Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 62
maintainers: ["FitimZulfiju", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d4d4ae36ec7580d55b92c6da75fc84efe83220469a7adb88060a1e7bfc569667/FitimZulfiju/JellyLive"
discussionCount: 3
---

**JellyLive** is a fast, modern **Jellyfin plugin** that replaces the default Live TV view with a sleek **Live TV, EPG Guide, and VOD (Movies & Series)** experience supporting **M3U**, **Xtream Codes**, and **Stalker Portal (MAC)** sources.

> **Note:** The standalone server, web PWA, and Android client have been split out into their own dedicated project (**ChannelGrid**). This repository focuses exclusively on the **Jellyfin Plugin**.

## Demo

## Highlights

- **Direct IPTV Sources:** **M3U**, **Xtream Codes**, and **Stalker Portal (MAC)** with auto-detect, editing, per-user category/channel filtering, and optional PIN lock.
- **Native Jellyfin Integration:** Single-DLL `.NET 10` plugin injected cleanly via **File Transformation** — automatically enables Jellyfin's native **Live TV** view when direct sources exist and no native tuner is configured (with zero Jellyfin core modifications or heavy guide imports).
