---
repo: "cplieger/animap"
name: "animap"
description: "A complete anime mapping database: AniList, AniDB, MAL, TVDB, TMDB and IMDb ids, cross-matched"
readmeQualityOk: true
url: "https://github.com/cplieger/animap"
language: "Go"
languages: ["Go"]
languagePcts: [87]
topics: ["anilist", "anime", "anime-mapping", "tvdb", "anidb", "dataset", "imdb", "json", "myanimelist", "tmdb"]
stars: 7
forks: 1
openIssues: 3
closedIssues: 510
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-05T09:58:37Z"
lastCommitAt: "2026-12-28T12:13:43Z"
lastReleaseAt: "2026-10-14T18:40:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 63
maintainers: ["tribble-trouble[bot]", "cplieger"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f0f0b99759dde306e3635819fb1281d2fc5eedeee10c0e7e50c6729da804126/cplieger/animap"
---

# animap

animap turns an AniList or AniDB anime id into its TheTVDB series, seasons and episodes, its TMDB movies and its MyAnimeList ids, from one JSON file.

The mapping lives in a database the project maintains privately and checks against AniDB's episode lists, TheTVDB's official episode order and TMDB, and a new file is built from it each week. A tool downloads `animap.json`, about 11 MB, and reads it with any JSON parser, or in Go with the [mapread](https://github.com/cplieger/animap/blob/HEAD/mapread/README.md) module. animap's own mapping work is licensed under the ODbL 1.0 and the code under Apache-2.0. The ids of AniDB, TheTVDB, TMDB and AniList stay under [their owners' terms](#data-sources-and-licence).

## Why use it

animap is built for tools beside Sonarr and Radarr that need the id, season and episodes those apps use, such as a SeaDex watcher, a list sync or a subtitle fetcher.
