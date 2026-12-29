---
repo: "firsttris/namarr"
name: "namarr"
description: "Self-hosted media renamer for movies, series and anime. FileBot-style matching against TMDB, TheTVDB, TVmaze and AniDB, ReNamer-style rules for photos and music, naming formats for Plex, Jellyfin, Emby and Kodi. Preview first, undo anything. Docker, web UI."
readmeQualityOk: true
url: "https://github.com/firsttris/namarr"
homepage: "https://firsttris.github.io/namarr/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["anidb", "filebot", "homelab", "renamer", "self-hosted", "tmdb", "tvdb", "anime", "bun", "docker"]
stars: 12
forks: 2
openIssues: 6
closedIssues: 10
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-10-01T06:19:51Z"
lastCommitAt: "2026-12-29T11:57:12Z"
lastReleaseAt: "2026-11-02T18:08:17Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 55
maintainers: ["firsttris", "github-actions[bot]", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1399289429/3d5af7a9-ebb7-4865-b517-88d9cf1ad531"
---

**The self-hosted renamer for movies, series and anime: a FileBot alternative for your home server.**

FileBot-style matching against TMDB, TheTVDB, TVmaze and AniDB, and ReNamer-style rules for everything else, in one
web UI in one Docker container, or as an AppImage on your Linux desktop. Every change starts as a preview, and every
change can be undone.

[Why?](#why-namarr) •
[Features](#features) •
[Quick start](#quick-start) •
[FAQ](#faq) •
[Documentation](https://firsttris.github.io/namarr/) •
[Development](#development)

🖼️ **[Tour in pictures](https://firsttris.github.io/namarr/)**: workbench, matching and the inbox, without installing anything

📥 **Sibling project: [Haul](https://github.com/firsttris/haul)**, the self-hosted download manager that fetches what namarr names, in the same look

> **Tip**
>
> **Nothing moves until you say so:** new jobs start in test mode and only show old → new. Every rename lands in
> the history and can be undone per file, per job or everything since a day
> (see [Actions](https://firsttris.github.io/namarr/workbench.html#actions)).

## Why namarr?

**Your library deserves better names than `Show.S02E01.1080p.WEB.h264-GRP.mkv`.** 🎬
