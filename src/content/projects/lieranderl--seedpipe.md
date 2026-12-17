---
repo: "lieranderl/seedpipe"
name: "seedpipe"
description: "TorrServer alternative in Rust: stream torrents to any player on Android TV, PC and NAS. Lampa plugin, web console, Docker. RAM-only, single binary"
readmeQualityOk: true
url: "https://github.com/lieranderl/seedpipe"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["android-tv", "bittorrent", "dlna", "http-streaming", "lampa", "media-server", "rust", "self-hosted", "streaming", "torrent"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-03T19:27:45Z"
lastCommitAt: "2026-12-17T11:28:00Z"
lastReleaseAt: "2026-12-09T12:05:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 54
maintainers: ["lieranderl", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1482590086/00d179f6-a40f-4647-bca5-9cac9676eb01"
fundingLinks: ["KO_FI:https://ko-fi.com/Y7A52CL4UC", "CUSTOM:https://yoomoney.ru/fundraise/1M7MNPHO2G2.261217"]
discussionCount: 0
---

seedpipe turns a magnet link, `.torrent` file or info hash into an HTTP stream that VLC, mpv, IINA, MX Player, Vimu or a browser can play and seek while the pieces are still arriving. Media never touches the disk: it lives in a RAM cache with a hard cap, which grows only while a stream downloads flat out and the system has memory to spare, and memory goes back to the system seconds after a stream ends.

The same engine runs as a single command-line binary, as a daemon with a REST API, a web console and an optional DLNA server for smart TVs, and inside an Android TV app.

## Quick start

Install it ([every other way](https://github.com/lieranderl/seedpipe/blob/HEAD/docs/install.md), including Docker and release archives):

```bash
brew install lieranderl/seedpipe/seedpipe        # macOS and Linux
```

```powershell
scoop bucket add seedpipe https://github.com/lieranderl/scoop-seedpipe; scoop install seedpipe   # Windows
```

**Play a torrent now.** `stream` buffers just long enough for your connection, starts the player and stops when the player exits. The example is [Sintel](https://durian.blender.org), an open film from the Blender Foundation:
