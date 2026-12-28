---
repo: "arashvakil/seerr-live-status"
name: "seerr-live-status"
description: "One live Telegram or Discord message per Seerr request, updated from approved to ready on Plex, Jellyfin or Emby"
readmeQualityOk: true
url: "https://github.com/arashvakil/seerr-live-status"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["plex", "radarr", "sabnzbd", "seerr", "sonarr", "telegram-bot", "discord", "jellyfin"]
stars: 31
forks: 2
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-23T17:38:19Z"
lastCommitAt: "2026-12-28T14:31:12Z"
lastReleaseAt: "2026-12-28T14:33:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 26
maintainers: ["arashvakil"]
openGraphImageUrl: "https://opengraph.githubassets.com/4827c189c3465a70da9d19c849824f064aba3afbcb34b4f30f5ba180191e6490/arashvakil/seerr-live-status"
---

# seerr-live-status

**One Telegram or Discord message per [Seerr](https://github.com/seerr-team/seerr) request that updates itself, from "Requested" to "Ready on Plex".**

The same cards on Discord:

Seerr's own notifications tell you a request was approved, then nothing until it is available. This fills the gap with a live card: what was found, how far along it is, and when it will be done.

## What you get

- **Live progress.** Percent, time left, size and speed, updated about every 12 seconds.
- **A timeline.** When it was requested, found, downloaded and ready.
- **Plain language.** "Found a 1080p version", not "WEBDL-1080p".
- **Quiet by design.** New cards arrive silently and edits never notify anyone. You get one short message when a title is ready, or when it needs help. A season that is still airing gets one when it starts and one when it is complete, not one per episode.
- **One card per TV request**, with a count such as "4 of 8 aired episodes ready".
- **Fits a phone.** Everyday lines are kept short enough not to wrap.

This is an independent project, not affiliated with Seerr.
