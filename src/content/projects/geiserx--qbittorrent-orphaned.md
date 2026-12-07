---
repo: "GeiserX/qbittorrent-orphaned"
name: "qbittorrent-orphaned"
description: "Find disk files not tracked by any qBittorrent torrent - reclaim storage and clean media libraries"
readmeQualityOk: true
url: "https://github.com/GeiserX/qbittorrent-orphaned"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["automation", "bittorrent", "cleanup", "devops", "disk-space", "file-cleanup", "file-management", "homelab", "media-management", "media-server"]
stars: 9
forks: 2
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2025-07-20T09:35:48Z"
lastCommitAt: "2026-12-07T14:02:52Z"
lastReleaseAt: "2026-09-30T15:16:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 58
maintainers: ["GeiserX", "robrich82"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1022988979/4458e330-1fe0-4bbf-917f-f0863e1a42e0"
fundingLinks: ["GITHUB:https://github.com/GeiserX", "PATREON:https://patreon.com/geiser", "BUY_ME_A_COFFEE:https://buymeacoffee.com/geiser", "THANKS_DEV:https://thanks.dev/u/gh/geiserx"]
---

**qbittorrent-orphaned** is a lightweight utility that identifies *orphaned files* -- files that exist on disk but are **not tracked by any torrent** in your qBittorrent instance. It connects to the qBittorrent Web API v2, walks the directories you configure, cross-references every file against every torrent, and reports what does not belong.

## Features

- One Python file whose only dependency is `requests`.
- Talks to the qBittorrent Web API v2, locally or over the network.
- Groups results by qBittorrent category, with uncategorized torrents under `__UNCATEGORIZED__`.
- Matches paths case-insensitively and prints each orphan with a readable size.
- Skips common metadata files (`.nfo`, `.jpg`, `.srt` and others) and macOS `._` files. Add your own with `IGNORE_SUFFIXES`.
- Filters known non-torrent files, such as transcoded copies, with `EXCLUDE_PATTERNS`.
- Only reports. It never deletes anything.

## Quick start

```bash
pip install qbittorrent-orphaned
QBIT_HOST=http://localhost:8080 QBIT_USER=admin QBIT_PASS=yourpassword \
  CATEGORY_FOLDERS="Films=/mnt/media/films;Shows=/mnt/media/shows" qbittorrent-orphaned
```
