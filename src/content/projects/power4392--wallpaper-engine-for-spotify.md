---
repo: "POWER4392/Wallpaper-Engine-for-Spotify"
name: "Wallpaper-Engine-for-Spotify"
description: "Display active Wallpaper Engine backgrounds and looping videos inside Spotify with translucent glassmorphism UI"
readmeQualityOk: true
url: "https://github.com/POWER4392/Wallpaper-Engine-for-Spotify"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [38, 24]
topics: ["spicetify-extensions", "spotify"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-10T03:06:00Z"
lastCommitAt: "2026-12-16T16:44:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 42
maintainers: ["POWER4392"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b90be921121609e926ae4fa2857141d12becb99d73a26dd7b9435741a7eda1b/POWER4392/Wallpaper-Engine-for-Spotify"
discussionCount: 1
---

# Wallpaper-Engine-for-Spotify

A Spicetify extension and Windows sync service that displays active Wallpaper Engine desktop backgrounds (live `.webm` videos, composited `.pkg` scenes, `.mp4` frame snapshots, and static images) or local `.webm` and `.gif` loops inside Spotify. It also adds translucent UI panels, album cover color tinting, and scroll-aware headers.

## Overview and architecture

The extension splits rendering and file access into two parts:

1. Frontend client (Spicetify extension): Runs inside Spotify's Chromium Embedded Framework (CEF) runtime, renders background media behind Spotify's DOM without blocking clicks or playback controls, applies frosted-glass styles through CSS custom properties, stores local offline videos in IndexedDB, and samples album cover colors to tint the interface.
2.
