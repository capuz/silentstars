---
repo: "miataru/miataru-server"
name: "miataru-server"
description: "this is the reference implementation for a miataru server"
readmeQualityOk: true
url: "https://github.com/miataru/miataru-server"
homepage: "https://miataru.com/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
stars: 39
forks: 7
openIssues: 0
closedIssues: 2
watchers: 5
contributors: 3
recentReleases: 1
createdAt: "2013-08-17T21:54:44Z"
lastCommitAt: "2026-12-26T11:37:54Z"
lastReleaseAt: "2026-10-22T16:54:39Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 79
undervaluedScore: 41
maintainers: ["bietiekay", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5693e04936bcc6dfeedee3e812c905df1dd6fd1728ecd83ea1bf53cb181ae407/miataru/miataru-server"
---

# miataru-server

**Version 3.1.0** updates security-sensitive dependencies in the server, Statistics UI, and WebSocket-to-MQTT bridge.

This is the source code of a Miataru server side implementation. You can get more information [here](http://www.miataru.com).

## What's New in Version 3.0

Version 3.0 updates the runtime and dependencies while retaining miataru API 1.1 and the existing `/v1/` and legacy endpoints.

- **Node.js 26 or newer** is required for the server and both Node.js tools under `dev/`; Docker and CI use Node.js 26.
- **Express 5 and Redis client 6** replace the previous major versions. Route patterns, empty-body validation, callback commands, and Redis transactions have been adapted.
- **Redis authentication** now uses `database.userName` and `database.password`. Existing populated fields that were previously ignored now affect connections.
- **Statistics UI** bundles Redis 8.10.1, requires `STATS_REDIS_PASSWORD` in Compose, and binds the cache port to loopback only.
- **Reproducible installs** use the committed lockfiles and `npm ci`. Development dependencies include Mocha 12 and Chai 6.
