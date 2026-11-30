---
repo: "openzim/youtube"
name: "youtube"
description: "Create a ZIM file from a Youtube channel/username/playlist"
readmeQualityOk: true
url: "https://github.com/openzim/youtube"
language: "Python"
languages: ["Python", "Vue"]
languagePcts: [57, 25]
topics: ["zim", "openzim", "youtube", "scraper"]
stars: 108
forks: 45
openIssues: 23
closedIssues: 252
watchers: 12
contributors: 28
recentReleases: 0
createdAt: "2016-02-08T01:05:16Z"
lastCommitAt: "2026-11-30T15:15:37Z"
lastReleaseAt: "2024-12-05T14:12:14Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 81
undervaluedScore: 46
maintainers: ["benoit74", "pawank925", "elfkuzco"]
openGraphImageUrl: "https://opengraph.githubassets.com/0af2a1b91ef0efd5b95f9410249ab59206fb6c985dcf4fd12c349a65fb948a39/openzim/youtube"
fundingLinks: ["GITHUB:https://github.com/kiwix"]
---

Youtube2zim
=============

`youtube2zim` allows you to create a [ZIM file](https://openzim.org)
from a Youtube Channel/Username or one-or-more Playlists.

It downloads the videos (`webm` or `mp4` extension – optionally
recompress them in lower-quality, smaller size), the thumbnails, the
subtitles and the authors' profile pictures; It then produces JSON files containing content for the channel, playlists, and videos, which are used by the UI, which is a Vue.js application that needs to be compiled as a static website with Vite and is then embedded inside the ZIM.

`youtube2zim` adheres to openZIM's [Contribution Guidelines](https://github.com/openzim/overview/wiki/Contributing).

`youtube2zim` has implemented openZIM's [Python bootstrap, conventions and policies](https://github.com/openzim/_python-bootstrap/blob/main/docs/Policy.md) **v2.0.0**.

# Documentation

For more details / advanced usage than what is in this README, see the [Manual](https://github.com/openzim/youtube/wiki/Manual) and [FAQ/FEE](https://github.com/openzim/youtube/wiki/FAQ---FEE).

# Prerequisites

- [Docker](https://docs.docker.com/engine/install/)
- amd64 or arm64 architecture
