---
repo: "yhkl-dev/NaviCLI"
name: "NaviCLI"
description: "A command line music player for Navidrome"
readmeQualityOk: true
url: "https://github.com/yhkl-dev/NaviCLI"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 11
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-08-04T02:25:45Z"
lastCommitAt: "2026-12-27T07:47:09Z"
lastReleaseAt: "2026-05-14T01:05:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 49
maintainers: ["yhkl-dev", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2bdce5a23bbb955943fda32a77902c90264d6b57d4326d567132a1b349fdd879/yhkl-dev/NaviCLI"
---

# NaviCLI

A lightweight command line music player for Navidrome, written in Go.

## Background
> I found that Feishin client is very slow on MacOS.
> To be honest, we don't need a GUI for listening to music.
> So I built this app to play Navidrome music from terminal.
> Hope you guys like it.

## Features

- Fast and lightweight, fetches your entire library concurrently
- Caches your library locally for instant restarts, refreshing in the background
- Streams original audio files — no forced mp3 transcoding
- Calm dark terminal UI with teal accent, braille cover art, and two-line song list
- Play/pause/skip with real-time progress bar and spinner
- Integrated search with in-place results (up to 100 matches)
- Browse and play server playlists (`Tab` / `L`, read-only)
- Browse and play server albums (`a`, read-only, cover-art preview, live filter)
- Volume control with visual bar
- Album cover art rendered as truecolor braille thumbnails
- Now Playing panel: cover art, track metadata, audio specs (format, bitrate, channels, size, plays)
- Sort modes: Random (shuffled) / Title / Artist / Album / Default (`s` key)
- Repeat mode: off / all / one (`r` key)
- Seek ±10s (`,` and `.`…
