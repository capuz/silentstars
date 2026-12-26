---
repo: "AnubisWatch/AnubisWatch"
name: "AnubisWatch"
description: "AnubisWatch is a zero-dependency, single-binary uptime monitoring platform built in pure Go. Inspired by the Egyptian god of the afterlife who weighed the hearts of the dead, AnubisWatch \"weighs\" your services' health with precision and authority."
readmeQualityOk: true
url: "https://github.com/AnubisWatch/AnubisWatch"
homepage: "https://anubis.watch"
language: "Go"
languages: ["Go"]
languagePcts: [78]
topics: ["monitor", "uptime", "uptime-monitor"]
stars: 8
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-04-03T22:52:59Z"
lastCommitAt: "2026-12-26T12:03:07Z"
lastReleaseAt: "2026-11-30T00:54:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 61
maintainers: ["ersinkoc", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/67ff67025cd0c841808223fe8872c4b9958ddf0c261580a46bbd490966426a3c/AnubisWatch/AnubisWatch"
---

# AnubisWatch

**The Judgment Never Sleeps**

AnubisWatch is a self-hosted uptime, synthetic monitoring, alerting, and status-page platform written in Go. It ships as a single `anubis` binary with embedded storage, an embedded React dashboard, REST/WebSocket/SSE/gRPC APIs, and optional Raft-backed clustering.

## Supported installation target

The current completion target is a standalone binary or Docker container with
persistent storage. Follow [Binary and Docker installation](https://github.com/AnubisWatch/AnubisWatch/blob/HEAD/docs/deployment/binary-and-docker.md)
for current commands, authentication, retention, backup and rollback boundaries.
The opt-in cluster deployment has separate prerequisites and remains
experimental; do not scale one standalone data volume. Quota and subscription
behavior and limitations are documented in that guide. The
[product release plan](https://github.com/AnubisWatch/AnubisWatch/blob/HEAD/docs/PRODUCT_RELEASE_PLAN.md) sets out the standalone
acceptance scope and the evidence still needed.
