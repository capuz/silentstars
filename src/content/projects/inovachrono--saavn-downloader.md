---
repo: "inovachrono/saavn-downloader"
name: "saavn-downloader"
description: "A Complete JioSaavn/Saavn Downloader package"
readmeQualityOk: true
url: "https://github.com/inovachrono/saavn-downloader"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["saavn", "jiosaavn", "songs", "playlist", "albums", "artist", "m4a", "mp3", "downloader", "bulk-downloader"]
stars: 141
forks: 54
openIssues: 1
closedIssues: 34
watchers: 6
contributors: 9
recentReleases: 0
createdAt: "2019-11-12T06:58:49Z"
lastCommitAt: "2026-12-04T04:35:45Z"
lastReleaseAt: "2025-10-16T17:48:39Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 87
undervaluedScore: 31
maintainers: ["inovachrono"]
openGraphImageUrl: "https://opengraph.githubassets.com/defcbbf4a6a106143c0c64a34454e227d1e44b72c8fd71003ab71fe7420d8d42/inovachrono/saavn-downloader"
---

# Saavn Downloader

Download songs, albums, playlists and artists from JioSaavn in high quality (320 kbps MP4, or 160 kbps if 320 isn't available) with metadata.

## Features

- Download a single song, playlist or album
- Download all albums of an artist (one folder per album)
- Download all songs of an artist
- Download all playlists, albums, and JioSaavn Originals/podcasts from your profile
- Clone your library to a new account (created by the script) or to an existing account
- Create a new account

The script waits 2 seconds between JioSaavn API calls. If JioSaavn starts rate-limiting (HTTP 403 or 429), it stops making requests for the rest of the run and finishes with errors, instead of downloading songs at a lower quality. Run it again later to get the rest.

## Installation

Install [uv](https://docs.astral.sh/uv/getting-started/installation/), then run this in the project folder:

```sh
uv sync
```

This installs Python 3.11 or newer and the dependencies into `.venv`.

## Usage

If a download fails at any point, run the same command again. Songs that were already downloaded are skipped.

### Download a song, playlist or album

Run the script and paste the URL when asked:
