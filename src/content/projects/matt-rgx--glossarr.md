---
repo: "matt-rgx/Glossarr"
name: "Glossarr"
description: "Transparent metadata translation proxy for Sonarr — TVDB, TMDB, AniList, Kitsu"
readmeQualityOk: true
url: "https://github.com/matt-rgx/Glossarr"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["anilist", "anime", "docker", "homelab", "kitsu", "metadata", "nodejs", "proxy", "self-hosted", "servarr"]
stars: 26
forks: 4
openIssues: 4
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-03-11T18:52:03Z"
lastCommitAt: "2026-12-01T21:48:12Z"
lastReleaseAt: "2026-03-13T13:02:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 22
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/7a569a6d8b3f28d8a1807c3103570bb2c72cb809710d5161f7ea9e019c1cc03b/matt-rgx/Glossarr"
---

Translate Sonarr's show, season, and episode metadata into your language — transparently.

---

Sonarr fetches TV metadata from Skyhook, which is almost exclusively in English. **Glossarr** is a lightweight HTTP/HTTPS proxy that sits transparently between Sonarr and Skyhook, intercepts metadata requests, and replaces titles and overviews with translations from [TVDB](https://thetvdb.com) and/or [TMDB](https://www.themoviedb.org) — for shows, seasons, and episodes.

## Features

- Translates **show**, **season**, and **episode** metadata (title + overview)
- Supports **TVDB** and **TMDB** as translation sources, with automatic field-level fallback
- Granular per-field control: `always`, `never`, or `native` (translate only if the show's original language matches yours)
- Dual-source support: fetch from both TVDB and TMDB in parallel, merge field by field
- **Anime support** via [AniList](https://anilist.co) and/or [Kitsu](https://kitsu.io) — dedicated sources with their own language setting, auto-detected via the [anime-lists](https://github.com/Fribb/anime-lists) mapping
- Zero npm dependencies — plain Node.js 20
- Transparent passthrough for all other Skyhook routes
