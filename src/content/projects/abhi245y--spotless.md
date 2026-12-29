---
repo: "abhi245y/spotless"
name: "spotless"
description: "Your music. Your console. No PSN required. Independent Spotify integration research for PS5."
readmeQualityOk: true
url: "https://github.com/abhi245y/spotless"
language: "Python"
languages: ["Python", "C"]
languagePcts: [58, 30]
stars: 37
forks: 9
openIssues: 12
closedIssues: 5
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-10-19T20:57:57Z"
lastCommitAt: "2026-12-29T15:45:08Z"
lastReleaseAt: "2026-10-19T20:58:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 59
undervaluedScore: 22
maintainers: ["abhi245y"]
openGraphImageUrl: "https://opengraph.githubassets.com/d05eb5f6c4c16cb609401bdb2a32fc1da563d71cea6e828427b6c72dd90f8cb0/abhi245y/spotless"
---

Spotless is a PS5 payload that lets the native Spotify app sign in with your
Spotify account without linking a PlayStation Network account. Load it once from a
jailbroken session and Spotify keeps working on every launch after that, including
background playback with the console's own music controls.

## Demo

## Features

- Spotify sign-in with the on-screen code or Spotify Connect from your phone
- Home, search, browsing, songs and videos: everything the native app offers
- Spotify Connect playback control from your phone
- Background playback while you play games
- Pause, previous and next from the Now Playing card
- One-time setup: the patch persists across app launches and reboots
- `Spotless-Restore.elf` puts the original app back

## Compatibility

| Component | Tested |
| --- | --- |
| Firmware | **13.00** |
| Spotify | **01.017.000** (PPSA05688) |
| Loader | Any ELF loader or Payload Manager |

Only the configuration above has been tested by the maintainer. Spotify 01.017.000
requires firmware 12.00 or later. Spotless checks the cached frontend before
patching and refuses versions it does not recognise, so an unsupported app version
fails safely.
