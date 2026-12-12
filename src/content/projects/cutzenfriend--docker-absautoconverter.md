---
repo: "cutzenfriend/docker-absautoconverter"
name: "docker-absautoconverter"
description: "A Docker to automatically convert all your current and future Audiobooks within Audiobookshelf to the single file .m4b format."
readmeQualityOk: true
url: "https://github.com/cutzenfriend/docker-absautoconverter"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 95
forks: 13
openIssues: 0
closedIssues: 21
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2023-12-26T10:09:47Z"
lastCommitAt: "2026-12-12T21:32:07Z"
lastReleaseAt: "2026-07-17T08:49:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 30
maintainers: ["cutzenfriend", "nidde-nedelius", "J3n50m4t"]
openGraphImageUrl: "https://opengraph.githubassets.com/883f6ddfb7c8ac434a0818293d6f2867213dfc83af22700acae5897263bc5dca/cutzenfriend/docker-absautoconverter"
---

A Docker to automatically convert all your current and future Audiobooks within Audiobookshelf to the single file .m4b format.
Your need (of cause) a running instance of Audiobookshelf for this Docker to work with!
(It can run on a different host than audiobookshelf if necessary)

## About The Project

I had a huge library of Audiobooks. Some of them were already .m4b but most of them were multiple mp3's.

I wanted to archive 3 things:
1. Convert all my mp3 only Audiobooks to .m4b but a maximum of X in parallel (to not stress the server CPU too much).
2. Automatic convert of newly added Audiobooks if they are not single file .m4b and let it check in cron style within a container.
3. Don't use 3rd party software and use the built in converter of Audiobookshelf instead. So the API of Audiobookshelf was the way to go.

https://hub.docker.com/r/cutzenfriend/abs-autoconverter
