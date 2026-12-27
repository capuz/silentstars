---
repo: "spool-player/spool"
name: "spool"
description: "Fast mpv-based Jellyfin client for LG TVs, Desktop, Android and Android TV"
readmeQualityOk: true
url: "https://github.com/spool-player/spool"
homepage: "https://spool-player.github.io/spool/"
language: "C++"
languages: ["C++", "QML"]
languagePcts: [58, 24]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-11T14:38:30Z"
lastCommitAt: "2026-12-27T11:48:24Z"
lastReleaseAt: "2026-08-17T09:53:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 58
maintainers: ["sachk"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b41ac3f5a6cfa38ee077942f12d5c4037c45784d3a202d57686f72397c90bfb/spool-player/spool"
---

# Spool

- libmpv: We've forked this and made it compatible in the directory above. keep libmpv behind a thin PlayerController / PlaybackController facade and do not let Jellyfin/network/UI code know about mpv internals.
- Qt6.11
  HTTP / REST: QNetworkAccessManager as the base, QRestAccessManager on top, plus QNetworkRequestFactory for shared base URL / headers / auth boilerplate. Use Qt’s JSON types (QJsonDocument, QJsonObject, QJsonArray) end to end. In Qt 6.11, QRestAccessManager is the REST-focused wrapper over QNetworkAccessManager, and Qt OpenAPI generates Qt HTTP clients using Qt Network APIs such as QRestAccessManager.
  API generation: Qt OpenAPI, not generic OpenAPI Generator, since you want the result to stay natively Qt-shaped. I would use it to generate the baseline Jellyfin client, then put a thin handwritten JellyfinApi facade over it for auth, session reporting, and whatever server-version weirdness you hit. Jellyfin does expose OpenAPI/Swagger docs, but there are recent reports of schema issues, so a wrapper layer is still wise.
  Database: QSqlDatabase with QSQLITE. That is the right choice for local cache/state in a client like this.
