---
repo: "unarr-hq/unarr"
name: "unarr"
description: "Sonarr, Radarr, Lidarr and Prowlarr together in one small Rust binary: the same APIs, the official web UIs"
readmeQualityOk: true
url: "https://github.com/unarr-hq/unarr"
homepage: "https://unarr-hq.github.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
topics: ["arr", "lidarr", "prowlarr", "radarr", "sonarr"]
stars: 72
forks: 6
openIssues: 7
closedIssues: 72
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-06T22:24:56Z"
lastCommitAt: "2026-12-30T11:05:26Z"
lastReleaseAt: "2026-12-29T15:16:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 42
maintainers: ["bateman", "renedis"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d7a788c1f3ac3685be84d446a6598bcdc309ce43e6e72da3c163272e7a319f8/unarr-hq/unarr"
fundingLinks: ["CUSTOM:https://sonarr.tv/donate", "CUSTOM:https://radarr.video/donate", "CUSTOM:https://lidarr.audio/donate", "CUSTOM:https://prowlarr.com/donate"]
---

# Unarr

Unarr brings Sonarr, Radarr, Lidarr and Prowlarr together in one small
Rust binary: the same APIs and the official web UIs, with your existing
databases imported at first start, so the tools around them keep working
unchanged. Each application runs inside it as a *personality*, with its
own port, database, settings and API key. The name reads as *un arr*,
Italian for "one arr": four in one.

It needs a fraction of the memory, at rest:

| | Originals | Unarr | Less |
|---|--:|--:|--:|
| Sonarr and Radarr | 523 MiB | 42 MiB | 92 % |
| Sonarr, Radarr and Prowlarr | 693 MiB | 52 MiB | 92 % |
| Lidarr | 252 MiB | 29 MiB | 88 % |
| All four | 960 MiB | 57 MiB | 94 % |

In daily use, with all four at work, it uses 85 to 175 MiB.

It answers faster, too. The slowest of a hundred calls to the lists of the
web UI:

| | Originals | Unarr | Less |
|---|--:|--:|--:|
| Sonarr's series | 333 ms | 86 ms | 74 % |
| Radarr's movies | 375 ms | 10 ms | 97 % |
| Radarr's collections | 118 ms | 3.5 ms | 97 % |
| A page of Radarr's history | 55 ms | 23 ms | 58 % |

## Getting started

The image is `ghcr.io/unarr-hq/unarr`, for amd64, arm64 and armv7.
