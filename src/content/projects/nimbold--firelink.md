---
repo: "nimbold/Firelink"
name: "Firelink"
description: "Cross-platform desktop download manager for direct files, browser handoffs, media, playlists, queues, and scheduling."
readmeQualityOk: true
url: "https://github.com/nimbold/Firelink"
homepage: "https://github.com/nimbold/Firelink"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [47, 44]
topics: ["aria2", "download-manager", "macos", "segmented-downloads", "desktop-app", "ffmpeg", "react", "rust", "tauri", "typescript"]
stars: 219
forks: 11
openIssues: 2
closedIssues: 42
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-01T00:34:13Z"
lastCommitAt: "2026-11-30T15:21:04Z"
lastReleaseAt: "2026-06-04T02:19:09Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 30
maintainers: ["nimbold"]
openGraphImageUrl: "https://opengraph.githubassets.com/98432ff3857d64f13691302617ea395051294bd03bed272d2c91f80f19413a98/nimbold/Firelink"
---

# Firelink

> A fast, focused desktop download manager for macOS, Windows, and Linux.

## What is Firelink?

Firelink manages direct downloads, browser captures, media, playlists, queues, and scheduling from one desktop app.

It uses a Rust and Tauri backend with a React and TypeScript interface. Required download and media engines are bundled with the app.

## Status

Firelink `1.5.2` is the latest desktop release.

Use [the latest Firelink Companion release, `2.2.5`](https://github.com/nimbold/Firelink-Extension/releases/tag/v2.2.5) with Firelink. The Companion is maintained in the [Firelink-Extension repository](https://github.com/nimbold/Firelink-Extension).

Current stack and engine baseline:

- **Desktop**: Tauri 2, Rust, React 19, TypeScript, Zustand, and SQLite.
- **Bundled engines**: `aria2 1.37.0` (Firelink native-async DNS and network target policy patch set), `yt-dlp 2026.11.23`, `Deno 2.9.8`, and `FFmpeg 9.1`.
- **Platforms & CI**: Maintained for macOS Apple silicon, Windows 10 22H2+ x64, and Linux x64, with frontend checks verified across Node 22, 24, and 26 LTS lines.
