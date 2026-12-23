---
repo: "issinoho/tvdinner"
name: "tvdinner"
description: "An MPV-powered lightweight CLI M3U player with rich EPG integration designed for Linux desktops."
readmeQualityOk: true
url: "https://github.com/issinoho/tvdinner"
homepage: "https://tvdinner.issinoho.com"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["home-media"]
stars: 6
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-17T17:36:17Z"
lastCommitAt: "2026-12-23T10:41:09Z"
lastReleaseAt: "2026-07-22T19:36:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 63
undervaluedScore: 37
maintainers: ["issinoho"]
openGraphImageUrl: "https://opengraph.githubassets.com/84f9c47b3e8b45242064a0b10472a5997eaf7a1a48722fb098fef38da9659ff7/issinoho/tvdinner"
discussionCount: 1
---

# tvdinner

A command-line IPTV player. Plays streams from an M3U/M3U8 playlist (or
a direct stream URL) using `mpv`, with a TiviMate-style on-screen EPG
overlay and a full program guide sourced from XMLTV data — auto-discovered
from the playlist, or an explicit URL — including timezone-aware
scheduling and configurable clock-correction shifts for feeds that
report incorrect times.

Primarily developed for and packaged on Linux (`.deb`/`.rpm`, see
below); also packaged for Windows as a self-contained installer (see
[Windows installer](#windows-installer)) that bundles its own mpv so
nothing else needs installing first.

This README covers install and the full command/options reference.
For a deeper walkthrough of each source (M3U, Xtream Codes, Stalker
Portal, HDHomeRun, Plex, local files, YouTube) and feature (program
guide, recording & scheduling, casting, TMDB ratings, backup, and
more), see the **[wiki](https://github.com/issinoho/tvdinner/wiki)**.

## Screenshots

The full program guide — channels down the left, a timeline across the
top, and a live "now" marker:
