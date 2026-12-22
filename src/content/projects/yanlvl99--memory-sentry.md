---
repo: "yanlvl99/memory-sentry"
name: "memory-sentry"
description: "Lowers Spotify Desktop's resident RAM in the background on Windows, through Spicetify"
readmeQualityOk: true
url: "https://github.com/yanlvl99/memory-sentry"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [58, 30]
topics: ["spicetify-apps", "spicetify-custom-apps", "spotify", "memory-management", "ram", "rust", "spicetify", "spotify-desktop", "typescript", "windows"]
stars: 30
forks: 1
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-23T16:36:19Z"
lastCommitAt: "2026-12-22T12:59:23Z"
lastReleaseAt: "2026-11-01T14:48:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 44
maintainers: ["yanlvl99"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1431295490/adf32a86-e1e2-448e-b9b6-fedce24ab574"
---

# Memory Sentry

English · [Português (Brasil)](https://github.com/yanlvl99/memory-sentry/blob/HEAD/README.pt-BR.md)

Leave Spotify open in the background and it still holds on to a good chunk of RAM, even when
you are not listening to anything. Memory Sentry makes it hold on to less while it sits in the
background on Windows, so that memory is there for whatever you are actually doing.

You control it from inside Spotify itself, through Spicetify (the tool that lets you customize
Spotify). A small separate program does the actual memory work.

Your music keeps playing without interruptions while Memory Sentry is on. The trade-off shows
up when you open the Spotify window again: it may take a moment longer to respond. If you
minimize Spotify and change tracks from the thumbnail preview or the miniplayer, this is
exactly the case it is made for.

This is an independent community project, not an official Spotify or Spicetify product. It is
still in testing — a release candidate, not the stable version yet — but the x64 build has been
in daily use for a while. If you try it, telling us how it went helps.

*One session, not a controlled before-and-after benchmark.*
