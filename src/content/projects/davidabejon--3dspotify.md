---
repo: "davidabejon/3DSpotify"
name: "3DSpotify"
description: "Native Spotify client for Nintendo 3DS"
readmeQualityOk: true
url: "https://github.com/davidabejon/3DSpotify"
homepage: "https://davidabejon.github.io/3DSpotify/"
language: "C"
languages: ["C"]
languagePcts: [88]
stars: 11
forks: 1
openIssues: 6
closedIssues: 28
watchers: 2
contributors: 2
recentReleases: 7
createdAt: "2026-01-09T17:03:05Z"
lastCommitAt: "2026-12-29T17:48:08Z"
lastReleaseAt: "2026-12-28T15:00:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 75
maintainers: ["davidabejon"]
openGraphImageUrl: "https://opengraph.githubassets.com/0eee3c00c555fe7456cd2ce1134961845e4c6b538618a4e135d5e1ab6cf20d6b/davidabejon/3DSpotify"
---

Unofficial Spotify client for the Nintendo 3DS

> **Warning**
>
> **Spotify account compatibility**
>
> Some Premium accounts, apparently those created after a certain date, can no
> longer get the audio keys 3DSpotify needs. Sign-in and search work, but every
> song fails with `Audio key refused (0x0001)`, even though the account plays
> normally in the official apps.
>
> This is a Spotify-side restriction that affects every librespot-based client
> ([librespot#1649](https://github.com/librespot-org/librespot/issues/1649)),
> not a problem with the app or your console. A future remote-control mode, to
> control Spotify playing on another device, will work with every account.

## Overview
This repository contains:
- The native 3DS client, with its entry point in `source/main.c` and UI modules in [source/ui](https://github.com/davidabejon/3DSpotify/blob/HEAD/source/ui), which pairs the account on-console, searches for songs, artists, albums and playlists, and plays audio locally with album artwork.
- Independent protocol probes and build/test tooling in `source` and `tests`.
