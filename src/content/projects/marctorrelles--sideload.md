---
repo: "marctorrelles/sideload"
name: "sideload"
description: "Move a Spotify library to YouTube Music: playlists, liked songs, albums, followed artists. Free, open source, every add verified. Runs on one Cloudflare Worker."
readmeQualityOk: true
url: "https://github.com/marctorrelles/sideload"
homepage: "https://sideload.marctorrelles.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [74]
topics: ["astro", "cloudflare-workers", "durable-objects", "hono", "innertube", "music-library", "music-migration", "oauth", "playlist-migration", "playlist-transfer"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-03T11:55:48Z"
lastCommitAt: "2026-12-26T11:58:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 41
maintainers: ["marctorrelles"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1355913821/95565968-18b0-4d59-a467-c739553153f7"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/marctorrelles"]
---

# Sideload

**Move your Spotify library to YouTube Music. Free, open source, nothing kept.**

Playlists, liked songs, saved albums, followed artists. Every add is read back and verified, and whatever YouTube Music does not have comes back to you as a list, not lost. No account, nothing to install: start it, close the tab, come back to a finished library.

**[sideload.marctorrelles.com](https://sideload.marctorrelles.com)** · [FAQ](https://sideload.marctorrelles.com/faq) · [Privacy](https://sideload.marctorrelles.com/privacy) · [Buy me a coffee](https://buymeacoffee.com/marctorrelles)

## How it works

**01 · Connect.** Spotify read-only with your own Client ID (Spotify caps third-party apps at five users each, so everyone brings their own; the page walks you through the two minutes it takes), then Google's device-code sign-in for YouTube Music.

**02 · Choose.** Tick what is worth keeping. Algorithmic playlists are off by default, the summary says what stays behind and how long the rest will take.
