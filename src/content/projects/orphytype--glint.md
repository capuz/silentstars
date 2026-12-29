---
repo: "orphytype/glint"
name: "glint"
description: "An unofficial Yandex Music client for Windows, macOS, Linux and Android, written in Rust."
readmeQualityOk: true
url: "https://github.com/orphytype/glint"
language: "Rust"
languages: ["Rust", "Kotlin"]
languagePcts: [66, 30]
stars: 12
forks: 4
openIssues: 0
closedIssues: 5
watchers: 2
contributors: 5
recentReleases: 10
createdAt: "2026-11-12T17:57:45Z"
lastCommitAt: "2026-12-29T18:03:34Z"
lastReleaseAt: "2026-12-17T22:26:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 59
maintainers: ["orphytype", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/71d23cc67b6cb7fe8cbcb76a1207dc2e70116199da3b50cdd2dd5c81cf733735/orphytype/glint"
discussionCount: 0
---

# Glint

An unofficial Yandex Music client for Windows, macOS, Linux and Android.

## Focus player and synced lyrics

## What it does

- **Playback and My Wave**: plays tracks, albums, playlists, editorial charts, and My Wave stations by track, artist, release, mood, or collection.
- **Synced lyrics**: shows line-synced and word-synced lyrics from Yandex Music, LRCLIB, and optional lrc.red, with intro count-in dots and lyricist credits.
- **Offline downloads**: saves tracks in Saver, Balanced, or Lossless (FLAC) quality with embedded ID3 or Vorbis/FLAC tags and cover art. Includes a dedicated downloads manager with search, sort, genre chips, album and artist grouping, and queue retry controls.
- **Audio engine**: runs a custom Rust audio pipeline (`glint-core`) on desktop and RUNE Android with AES-128-CTR stream decryption, a 10-band equaliser, gapless preloading, and a real-time waveform seek bar.
- **Interface and visual modes**: switches between Focus (default) and Classic player layouts, dark and light themes, frosted glass surfaces, fluted-glass wave backgrounds, optional seasonal icons, and responsive phone or tablet layouts.
