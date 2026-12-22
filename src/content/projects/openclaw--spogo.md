---
repo: "openclaw/spogo"
name: "spogo"
description: "🎧 Spotify, but make it terminal. Power CLI using web cookies."
readmeQualityOk: true
url: "https://github.com/openclaw/spogo"
homepage: "https://spogo.sh/"
language: "Go"
languages: ["Go"]
languagePcts: [94]
stars: 284
forks: 44
openIssues: 0
closedIssues: 18
watchers: 3
contributors: 34
recentReleases: 0
createdAt: "2026-01-02T16:17:37Z"
lastCommitAt: "2026-12-22T19:54:06Z"
lastReleaseAt: "2026-08-23T20:51:19Z"
status: "thriving"
tags: ["funded"]
healthScore: 95
undervaluedScore: 37
maintainers: ["steipete", "github-actions[bot]", "vincentkoc"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b8eb26e0df1b63013f60dafee93cd1ea8c2c7571917ed17575c2d4611676587/openclaw/spogo"
fundingLinks: ["GITHUB:https://github.com/openclaw"]
---

# 🎧 spogo - Spotify, but make it terminal.

 Power CLI using Spotify browser cookies or official OAuth. Search, control playback, manage library/playlists, and script with JSON/plain output.

Product direction and compatibility policy: [VISION.md](https://github.com/openclaw/spogo/blob/HEAD/VISION.md).

## Features

- Search tracks, albums, artists, playlists, shows, episodes
- Playback control: play/pause/next/prev/seek/volume/shuffle/repeat
- Play artists (starts with top tracks)
- Queue management
- Library management (save/remove/follow)
- User listening data: top tracks by Spotify affinity and available recent plays
- Playlist management (create/add/remove/list)
- Device selection and status
- Browser cookie import via `sweetcookie`
- Official Spotify Authorization Code OAuth with PKCE, refresh tokens, and a secure per-profile token cache
- Explicit `--auth cookies|oauth` selection for Web API requests
- `--json` and `--plain` for scripting
- Colorized human output (respects `NO_COLOR`, `TERM=dumb`, `--no-color`)
- Engine switch: `auto` (connect → web → local Spotify.app for playback on macOS), `connect` (internal endpoints), `web` (Web API endpoints; search/info/playback…
