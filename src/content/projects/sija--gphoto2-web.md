---
repo: "Sija/gphoto2-web"
name: "gphoto2-web"
description: "REST API for libgphoto2"
readmeQualityOk: true
url: "https://github.com/Sija/gphoto2-web"
language: "Crystal"
languages: ["Crystal"]
languagePcts: [100]
topics: ["libgphoto2", "crystal", "rest", "web", "api", "photography", "gphoto2", "camera", "dslr"]
stars: 14
forks: 2
openIssues: 2
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2016-07-28T03:38:39Z"
lastCommitAt: "2026-12-18T05:43:02Z"
lastReleaseAt: "2025-01-21T13:30:44Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero", "funded"]
healthScore: 80
undervaluedScore: 58
maintainers: ["Sija"]
openGraphImageUrl: "https://opengraph.githubassets.com/e00a360252349ccf5b33458813ca96fb2177e898e5091251063606bcf5fcdc7c/Sija/gphoto2-web"
fundingLinks: ["GITHUB:https://github.com/Sija", "CUSTOM:https://paypal.me/sijawusz", "CUSTOM:https://revolut.me/sija"]
---

# gphoto2-web [](https://github.com/Sija/gphoto2-web/actions/workflows/ci.yml) [](https://github.com/Sija/gphoto2-web/blob/master/LICENSE)

REST web API for the [libgphoto2](http://www.gphoto.org) library. You can use it to take pictures, previews (handy for implementing poor man's liveview feature), control/obtain various camera settings, and access connected camera's filesystem - all via JSON-based requests.

## Goals

- Providing a generic camera REST API
- Providing a feature parity with [libgphoto2](https://github.com/gphoto/libgphoto2) library
- Being a testbed for [gphoto2.cr](https://github.com/Sija/gphoto2.cr) shard
- Clean and readable code ✨
- Rock-solid stability 🪨
- High performance 🚀

## Non-Goals

- Including customizable business logic
- Including camera-specific features

## Features

### 🐻 Necessities

- Multiple cameras support
- Camera detection
- Camera identification
- Camera connection reloading
- Camera ability detection
- Image capture [^1]
- Live-view [^1]
- Configuration reading/modification [^1]
- Filesystem access [^1]
