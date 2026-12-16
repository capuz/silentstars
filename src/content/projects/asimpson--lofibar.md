---
repo: "asimpson/lofibar"
name: "lofibar"
description: "lofibar is a minimal system tray application that streams lofi beats directly from Twitch."
readmeQualityOk: true
url: "https://github.com/asimpson/lofibar"
homepage: "https://asimpson.github.io/lofibar/"
language: "Swift"
languages: ["Swift", "Go"]
languagePcts: [49, 48]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-11-18T04:33:38Z"
lastCommitAt: "2026-12-16T01:06:09Z"
lastReleaseAt: "2025-10-12T15:07:55Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 40
maintainers: ["asimpson"]
openGraphImageUrl: "https://opengraph.githubassets.com/04b58c86134e9ab3e95dd99de5ebc1bcf47eb69e93527f90813f42cb8208e7f9/asimpson/lofibar"
---

# lofibar

lofibar is a minimal menu bar / system tray application that streams audio-only lofi beats from Twitch (defaulting to `lofigirl`) without browser overhead.

## Architecture

- **macOS (`macos/`)**: Native SwiftUI + `AVPlayer` menu bar app with macOS Now Playing / media key controls (`MPNowPlayingInfoCenter` & `MPRemoteCommandCenter`).
- **Linux (`src/`)**: Pure-Go system tray app using D-Bus StatusNotifierItem (`fyne.io/systray`) and D-Bus MPRIS media controls, streaming via `ffplay`.

## Requirements

- **macOS**: macOS 13.0+
- **Linux**: `ffplay` (from `ffmpeg`) in `PATH`, a running D-Bus session bus, and a tray supporting StatusNotifierItem (KDE, GNOME with AppIndicator extension, Waybar, etc.)

## Building

### Linux

```bash
cd src
CGO_ENABLED=0 go build -o lofibar .
```

### macOS

Open `macos/lofibar.xcodeproj` in Xcode and build the `lofibar` target.

## Usage (Linux)

```bash
# Stream default channel (lofigirl)
./lofibar

# Stream a different Twitch channel
./lofibar -channel <channel>
```
