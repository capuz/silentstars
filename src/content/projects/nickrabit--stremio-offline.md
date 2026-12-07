---
repo: "NickRabit/stremio-offline"
name: "stremio-offline"
description: "Self-hosted client for Stremio addons: catalogs, playback, a download queue and a local library. Docker and Synology NAS first, with desktop apps for macOS, Windows and Linux."
readmeQualityOk: true
url: "https://github.com/NickRabit/stremio-offline"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["docker", "ffmpeg", "homelab", "nas", "react", "self-hosted", "stremio", "synology", "typescript", "electron"]
stars: 11
forks: 0
openIssues: 2
closedIssues: 6
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-08-31T15:22:12Z"
lastCommitAt: "2026-12-07T13:31:03Z"
lastReleaseAt: "2026-09-07T12:28:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 45
maintainers: ["NickRabit", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c79386b4233647c1efdbb200a82719d813248687a6ead070357f9dabef236bf5/NickRabit/stremio-offline"
fundingLinks: ["KO_FI:https://ko-fi.com/nickrabit"]
---

# Stremio Offline

Self-hosted web client for standard [Stremio](https://www.stremio.com/) addons.
It reads catalog and stream manifests, aggregates streams and subtitles, plays
HTTP sources through a compatible HLS layer, and saves direct streams into a
persistent download queue and a local library.

The server runs in four ways:

- **Docker**, the primary target — a host that is always on, a Synology NAS in
  particular — used from a browser on any device on the home network. The image
  is on [Docker Hub](https://hub.docker.com/r/nickrabit/stremio-offline) and
  [GHCR](https://github.com/NickRabit/stremio-offline/pkgs/container/stremio-offline)
  for amd64 and arm64.
- **A macOS app** for Apple Silicon, which runs the server on the Mac or opens
  one elsewhere, such as the NAS.
- **A Windows app** for Windows 10 and 11 (x64), which does the same.
- **A Linux app** for x64 PCs with glibc 2.35 or newer, distributed as a
  `.deb` and an AppImage, with the same local and remote server modes.

On a television, **an Android TV app** connects to any of them and is driven
with the remote. Phones and tablets use the browser, which can add the app to
the Home Screen.
