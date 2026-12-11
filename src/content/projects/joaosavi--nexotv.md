---
repo: "joaosavi/nexotv"
name: "nexotv"
description: "Watch your IPTV streams directly in Stremio"
readmeQualityOk: true
url: "https://github.com/joaosavi/nexotv"
homepage: "https://263f84288ddb-nexotv.baby-beamup.club/"
language: "TypeScript"
languages: ["TypeScript", "Vue"]
languagePcts: [73, 24]
topics: ["docker", "epg", "iptv", "m3u", "nodejs", "self-hosted", "stremio", "stremio-addon", "xmltv", "xtream-codes"]
stars: 70
forks: 23
openIssues: 1
closedIssues: 16
watchers: 0
contributors: 4
recentReleases: 7
createdAt: "2026-03-02T00:40:15Z"
lastCommitAt: "2026-12-11T19:59:39Z"
lastReleaseAt: "2026-11-29T21:02:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 53
maintainers: ["joaosavi", "github-actions[bot]", "DominoLeChat"]
openGraphImageUrl: "https://opengraph.githubassets.com/7bab353cded35e22703afc9dd416804f58138690bb367762eeb6372f1d51fe04/joaosavi/nexotv"
---

Watch your IPTV channels in Stremio. NexoTV turns an Xtream Codes panel, an M3U playlist, or the free iptv-org list into a Stremio addon with channels, logos, and a program guide.

## Features

- **Three sources.** Xtream Codes panels (HLS or MPEG-TS links), M3U and M3U+ playlists, and the free [iptv-org](https://github.com/iptv-org/iptv) channels filtered by country and category.
- **Program guide.** Each channel shows what is on now and next, from the panel's XMLTV, the playlist's `url-tvg`, or a custom guide URL. Gzipped guides work too, and a time offset in hours fixes a guide that runs early or late.
- **Your choice of look and player.** Channel artwork can be portrait, square, or 16:9, and logos can be resized to fit it. An M3U playlist that only answers some players can be read with a player's User-Agent (TiviMate, Kodi, VLC and others) or your own.
- **Source check before install.** The configure page tests the source and reports channels, groups, and guide coverage, with a clear reason when a step fails.
- **One instance, many users.** Each configuration lives in a token inside the addon URL, encrypted when `CONFIG_SECRET` is set, so there are no accounts to manage.
