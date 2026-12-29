---
repo: "chalomadek/orquestarr"
name: "orquestarr"
description: "Self-hosted synced lyrics (.lrc) for your whole music library, with CPU-only AI for the tracks nobody has synced"
readmeQualityOk: true
url: "https://github.com/chalomadek/orquestarr"
homepage: "https://chalomadek.github.io/orquestarr/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [63, 31]
topics: ["docker", "jellyfin", "lidarr", "lrc", "lyrics", "navidrome", "selfhosted"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-12T19:22:17Z"
lastCommitAt: "2026-12-29T22:51:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 23
maintainers: ["chalomadek"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6fed679b512ca317c9613aa7f6d42184a1d137f34f5175f4723e83089e6bb25/chalomadek/orquestarr"
---

# Lyrimark Server

**Synced lyrics (`.lrc`) for your whole music library, on your own server.**

It finds the lyrics for every track, syncs them with AI when needed and saves an `.lrc` next to each file,<br>
ready for Navidrome, Jellyfin, Plex or any player that reads synced lyrics.

**English** · [Español](https://github.com/chalomadek/orquestarr/blob/HEAD/README.es.md)

## What is Lyrimark Server?

Many players show the lyrics as the song plays, but only if there is an `.lrc` file with the time of each line. Getting those files for hundreds or thousands of tracks is tedious: some lyrics are online already synced, others only as plain text, and others are nowhere to be found.

Lyrimark Server does this automatically, without supervision:
