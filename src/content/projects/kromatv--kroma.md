---
repo: "kromatv/kroma"
name: "kroma"
description: "Self-hosted, direct-play, HEVC-first media streaming — Rust server + web, Samsung (Tizen) & LG (webOS) TV clients. A personal Netflix/Plex for your NAS."
readmeQualityOk: true
url: "https://github.com/kromatv/kroma"
homepage: "https://kroma.tv"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [60, 36]
topics: ["axum", "bun", "direct-play", "h265", "hevc", "jellyfin", "media-server", "monorepo", "nas", "plex"]
stars: 84
forks: 11
openIssues: 4
closedIssues: 173
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-06-28T00:21:37Z"
lastCommitAt: "2026-12-22T09:38:54Z"
lastReleaseAt: "2026-07-16T11:08:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 36
maintainers: ["maxscharwath", "balajiv113"]
openGraphImageUrl: "https://opengraph.githubassets.com/580b2c7f0e80dacdd2a5cf46398d4f0c747c1a618c8f1effa0898ce9cc036d87/kromatv/kroma"
fundingLinks: ["KO_FI:https://ko-fi.com/kromatv"]
---

A self-hosted media server and the apps that play from it.<br/>
One Rust binary scans your files and streams them to the web, your phone, your TV and your desktop.<br/>
Everything past playback and catalog is a module you install from inside the app.

## Features

## Get started

KROMA is a server that holds your films and series, and apps that play them.
On a Linux computer or a NAS with Docker, one command starts the server:

```bash
docker run -d --name kroma --restart unless-stopped \
  -p 4040:4040 \
  -v kroma-data:/data \
  -v /srv/media:/media \
  ghcr.io/kromatv/kroma:latest
```

Replace `/srv/media` with the folder that holds your media. Then open
`http://SERVER_IP:4040` from a browser on the same network, create your
account, and add your folders under `/media`.

The [setup guides](https://github.com/kromatv/kroma/blob/HEAD/docs/setup/README.md) take you through the rest, step by
step:
