---
repo: "envermeister/Zanzibarr"
name: "Zanzibarr"
description: "Zanzibarr streams NZB content from Usenet without downloading — instant start, true seek, PAR2 repair, Dolby Vision. Windows · macOS ·  iOS · Linux · Android · Google TV · Samsung Tizen · LG WebOS"
readmeQualityOk: true
url: "https://github.com/envermeister/Zanzibarr"
homepage: "https://zanzibarr.app"
language: "Dart"
languages: ["Dart", "Rust"]
languagePcts: [60, 35]
topics: ["arr-services", "arr-stack", "newsreader", "newznab", "nzb", "nzb-files", "nzb-indexers", "nzbdav", "nzbget", "nzbhydra"]
stars: 34
forks: 6
openIssues: 5
closedIssues: 6
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-07-18T21:28:59Z"
lastCommitAt: "2026-11-28T12:06:52Z"
lastReleaseAt: "2026-10-13T10:03:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 88
undervaluedScore: 45
maintainers: ["xmtaha"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9f011619343154481b166eb1dc89e99db7bb2b027a799aeb80d88920f854a22/envermeister/Zanzibarr"
fundingLinks: ["KO_FI:https://ko-fi.com/envermeister", "BUY_ME_A_COFFEE:https://buymeacoffee.com/envermeister"]
---

---

Zanzibarr turns Usenet into your personal streaming library. Point it at any `.nzb` and the video starts playing in seconds — **no download queue, no waiting for the full file, no disk space sacrificed**. Scrub to the final scene of a 4K remux before the first act would have finished downloading. It feels like magic; it's really just a very disciplined engine.

## Screenshots

## New in v2.1

- **Native Samsung Tizen and LG webOS TV** — Tizen 6.0, separate Tizen 10/2026 and webOS 26 Re:New+ packages use each platform's native video player with the same lazy Rust engine, D-pad controls, shared search/history, episode queue and SRT/WebVTT subtitles. The TPKs are test-signed and the IPK is a test-development package; physical-device validation is pending.
- **Lower-memory Android TV playback** — an optional low-memory mode and automatic one/two-connection profile reduce segment caches, prefetch windows and mpv buffers. Prefetch advances only as segments are consumed, and paused playback does not keep fetching ahead.
- **Playback defaults that fit your setup** — configure app-wide seek step, video/audio presets and subtitle font; a title's own saved settings still take priority.
