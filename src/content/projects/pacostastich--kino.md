---
repo: "PacostaStich/kino"
name: "kino"
description: "Blazing-fast desktop media player written in Rust, powered by FFmpeg."
readmeQualityOk: true
url: "https://github.com/PacostaStich/kino"
homepage: "https://getkino.pages.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [68]
topics: ["audio-player", "desktop-app", "egui", "ffmpeg", "media-player", "rust", "video-player", "windows", "built-in-rust", "written-in-rust"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-26T00:40:28Z"
lastCommitAt: "2026-12-29T11:58:33Z"
lastReleaseAt: "2026-12-28T17:20:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 46
maintainers: ["PacostaStich"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1511957089/45f702bd-0ace-4a8e-a051-f002efbabc72"
---

A desktop video and audio player written in Rust, backed by FFmpeg.

## Overview

Kino is a native desktop player written in Rust for local video and audio files. It plays most formats supported by FFmpeg in a dark window with translucent controls that hide automatically during playback.

## Screenshots

## What it does

- Plays local video and audio files in a single dark, frameless window with no extra helper programs launched in the background, keeping startup quick and memory usage low.
- Handles common formats through FFmpeg, including MP4, MKV, WebM, AVI, MOV, MP3, FLAC, and WAV, at native resolution (1440p, 4K, and ultrawide).
- Uses hardware video decoding and direct graphics-card rendering on Windows, macOS, and Linux when supported by the graphics driver, falls back automatically when needed, and lets you turn it on or off under **Settings → Playback**.
- Plays HDR videos (HDR10, HDR10+, HLG, and Dolby Vision) with automatic HDR-to-SDR tone mapping so colors and brightness look natural on standard screens, including in timeline previews and the blurred controls background.
