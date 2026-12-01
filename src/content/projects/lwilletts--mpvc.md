---
repo: "lwilletts/mpvc"
name: "mpvc"
description: "An mpc-like control interface for mpv."
readmeQualityOk: true
url: "https://github.com/lwilletts/mpvc"
language: "Shell"
languages: ["Shell"]
languagePcts: [99]
topics: ["mpv", "music-player", "media-player", "commandline-tool", "minimalist"]
stars: 164
forks: 16
openIssues: 1
closedIssues: 33
watchers: 7
contributors: 9
recentReleases: 0
createdAt: "2016-01-13T02:01:26Z"
lastCommitAt: "2026-12-01T09:05:34Z"
lastReleaseAt: "2025-07-25T15:07:49Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 43
maintainers: ["gmt4"]
openGraphImageUrl: "https://opengraph.githubassets.com/81997e6f435cefd03d3839a4ef279c9ed3bb6793eb7ee4fb34c8db6d0952dcc7/lwilletts/mpvc"
---

# 🎧 mpvc

An elegant, lightweight, mpc-like command-line and web controller for the mpv media player, built on POSIX shell scripts and Unix sockets.

> ⚠️ **Project Status:** Active development, issue tracking, and the latest version live in [`gmt4/mpvc`](https://github.com/gmt4/mpvc). Tagged major releases are synced directly to the upstream repository [`lwilletts/mpvc`](https://github.com/lwilletts/mpvc) to maintain continuity for downstream package managers ([Project origin & story](https://gmt4.github.io/mpvc/logbook.html)).

[🌐 Watch the Demo](https://gmt4.github.io/mpvc/)

## ⚡ Installation

The `mpvc-installer quickstart` automated install runs strictly in user-space (no sudo/root access). If you ever want to remove it, it leaves no messy traces, just do `mpvc-installer quickstart-rm`.

```bash
curl -fsSLO https://github.com/gmt4/mpvc/raw/master/extras/mpvc-installer;
# take your time to review the mpvc-installer for peace-of-mind
env BINDIR="$HOME/bin" /bin/sh ./mpvc-installer quickstart
```
