---
repo: "cplieger/seadex-scout"
name: "seadex-scout"
description: "Keep your Sonarr and Radarr anime library in sync with SeaDex's best releases"
readmeQualityOk: true
url: "https://github.com/cplieger/seadex-scout"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["anime", "docker", "golang", "homelab", "radarr", "seadex", "self-hosted", "sonarr", "prowlarr", "torznab"]
stars: 5
forks: 3
openIssues: 5
closedIssues: 13
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-09T23:45:18Z"
lastCommitAt: "2026-12-27T12:30:50Z"
lastReleaseAt: "2026-07-12T12:22:07Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 61
maintainers: ["tribble-trouble[bot]", "cplieger"]
openGraphImageUrl: "https://opengraph.githubassets.com/931f56bfcb4001d522c5b30ef74a39c0ebe6f74010b55c055f5f0f966a485acb/cplieger/seadex-scout"
---

# seadex-scout

This README may describe changes that are not released yet. For the newest stable release, follow the [README on the `main` branch](https://github.com/cplieger/seadex-scout/blob/main/README.md).

seadex-scout keeps your Sonarr and Radarr anime library in sync with the best releases on [SeaDex](https://seadex.moe), the community list of the best release for each show. It shows where a better release exists and leaves downloads to Sonarr and Radarr.

## What it does

seadex-scout helps you keep your anime library on SeaDex's recommended releases:

- Tells you when SeaDex lists a better release than yours, or a newer v2 or REPACK of it.
- Shows those upgrades, and how much of your library matches SeaDex, in Grafana.
- Writes an on-demand report comparing each season, film and special you have with SeaDex.
- Can offer SeaDex's picks to Sonarr and Radarr as an indexer, so they download them under your quality rules.

You can leave out remuxes, require dual audio, skip specials and add AnimeBytes releases.
