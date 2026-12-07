---
repo: "DamianEhrenburg/yakata"
name: "yakata"
description: "Visual novel launcher and playtime tracker for Windows"
readmeQualityOk: true
url: "https://github.com/DamianEhrenburg/yakata"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["desktop-app", "dioxus", "launcher", "playtime-tracker", "rust", "tracker", "visual-novel", "visualnovel", "vn", "vndb"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 6
createdAt: "2026-10-31T12:48:15Z"
lastCommitAt: "2026-12-07T12:31:43Z"
lastReleaseAt: "2026-12-07T11:23:50Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 71
undervaluedScore: 37
maintainers: ["enotan", "DamianEhrenburg"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1d0db95398e62008bd50a86f201f8b600f826fcec17ccb9bfee19b61042a54f/DamianEhrenburg/yakata"
---

Visual novel library, launcher, and playtime tracker for Windows, built with Rust and Dioxus.

## Overview

Yakata is a desktop visual novel launcher and tracker for Windows. It catalogs your collection, pulls metadata and covers from VNDB, tracks playtime across launcher and wrapper processes, and displays Discord Rich Presence.

## Features

- Add visual novels one by one, scan local game folders in bulk via drag-and-drop with VNDB match switching, or import a VNDB user list
- Pull metadata, descriptions with hidden spoilers, tags, developers, average length, and cover art from VNDB
- Track total playtime and session logs across child processes and engine wrappers
- Launch Japanese titles with Locale Emulator directly from the app
- Organize your library with sidebar shelves, clickable tags, search, 10-point crystal ratings, and drag-and-drop custom order
- Virtualized library grid and local cover caching built to stay fast past 1000+ entries
- Track story routes, manual sessions, and personal notes
- Discord Rich Presence with optional app name, game status, active route, and elapsed playtime
- Blur 18+ covers with reveal on hover
- Export and import JSON library backups with…
