---
repo: "lazykern/mprisence"
name: "mprisence"
description: "A Discord Rich Presence for MPRIS media players and web players"
readmeQualityOk: true
url: "https://github.com/lazykern/mprisence"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["discord", "mpris", "rich-presence", "discord-rich-presence", "rust"]
stars: 163
forks: 18
openIssues: 2
closedIssues: 69
watchers: 3
contributors: 13
recentReleases: 0
createdAt: "2023-06-24T17:36:10Z"
lastCommitAt: "2026-12-29T11:25:47Z"
lastReleaseAt: "2024-07-10T07:36:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 43
maintainers: ["lazykern", "Bot-37"]
openGraphImageUrl: "https://opengraph.githubassets.com/a033c2257deecfd0e1062e0ef55759b14469b5ea4f0debf156b4f77f236f9a41/lazykern/mprisence"
---

# mprisence

**Discord Rich Presence for Linux media players**

[Overview](#overview) • [Supported players](#supported-players) • [Quick start](#quick-start) • [Configuration](#configuration) • [Web players](#web-players) • [Development](#development) • [Troubleshooting](#troubleshooting)

Reads MPRIS metadata over D-Bus → renders Discord Rich Presence → syncs with current media.

Works with **VLC, MPV, Rhythmbox, Strawberry, CMUS, MPD, [and more](#supported-players)**. Has a [browser bridge](#web-players) for web players (YouTube Music, SoundCloud, etc.) when browser MPRIS is not enough.

## Overview

### How it works

```text
local player or browser tab
  → MPRIS metadata on D-Bus
  → mprisence
  → Discord Rich Presence
```

Browser bridge path (optional - see [Web players](#web-players)):

```text
supported website
  → browser extension
  → MPRIS bridge (native host)
  → mprisence
  → Discord Rich Presence
```
