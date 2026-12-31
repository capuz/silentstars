---
repo: "NickRabit/stremio-offline"
name: "stremio-offline"
description: "Self-hosted client for Stremio addons: catalogs, playback, a download queue and a local library. Docker and Synology NAS first, with desktop apps for macOS, Windows and Linux."
readmeQualityOk: true
url: "https://github.com/NickRabit/stremio-offline"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [73]
topics: ["docker", "ffmpeg", "homelab", "nas", "react", "self-hosted", "stremio", "synology", "typescript", "electron"]
stars: 11
forks: 0
openIssues: 1
closedIssues: 7
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-08-31T15:22:12Z"
lastCommitAt: "2026-12-31T10:25:02Z"
lastReleaseAt: "2026-12-31T10:40:36Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 54
maintainers: ["NickRabit", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c79386b4233647c1efdbb200a82719d813248687a6ead070357f9dabef236bf5/NickRabit/stremio-offline"
fundingLinks: ["KO_FI:https://ko-fi.com/nickrabit"]
---

# Stremio Offline

Stremio Offline is a server for your [Stremio](https://www.stremio.com/) addons that
you run at home. Phones, computers and the TV connect to it, and it does the talking
to the outside: it gets the catalogs, posters and streams, and downloads what you
want to keep. Your addons and debrid service see one address, your server's.

People often ask how it differs from Jellyfin or Radarr. It doesn't search indexers
or build a collection for you like Radarr does. It has a library, but the main thing
is your addons, and if you already run Jellyfin or Plex, keep it: this can read
their libraries, or just use the same files. Trailers are the one exception to
everything going through the server, those open on YouTube.

You can run it

- **in Docker**, on a Synology NAS for example, which is what it was first made for.
  The image is on [Docker Hub](https://hub.docker.com/r/nickrabit/stremio-offline) and
  [GHCR](https://github.com/NickRabit/stremio-offline/pkgs/container/stremio-offline)
  for amd64 and arm64,
- **as a Mac app** (Apple Silicon),
- **as a Windows app** (Windows 10 and 11, x64),
- **as a Linux app** (x64, glibc 2.35 or newer), a `.deb` or an AppImage.
