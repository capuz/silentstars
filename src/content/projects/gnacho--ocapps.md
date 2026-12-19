---
repo: "gnacho/ocapps"
name: "ocapps"
description: "Unified companion server for OpenCloud apps: News (RSS), Notes (Markdown) and ocphotos (Memories-style gallery). Multi-user, Go, SQLite."
readmeQualityOk: true
url: "https://github.com/gnacho/ocapps"
homepage: "https://github.com/gnacho/ocapps"
language: "Go"
languages: ["Go"]
languagePcts: [90]
stars: 7
forks: 1
openIssues: 6
closedIssues: 34
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-17T10:09:51Z"
lastCommitAt: "2026-12-19T09:34:31Z"
lastReleaseAt: "2026-11-18T23:02:52Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 65
maintainers: ["gnacho", "s10l"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c4d7f2097028076089011cceac765b312a791994aa8de36f95da38dd95975a6/gnacho/ocapps"
---

# ocapps - unified backend for the OpenCloud apps (news + notes + photos)

`ocapps` is a single Go service that replaces the three Go backends behind
the OpenCloud apps (`ocnews`, `ocnotes`, `ocphotos`): one static binary, one
listener (`127.0.0.1:8077` by default), one systemd unit and one proxy upstream, serving
the **same API contracts** as the three original services (News API v1.3,
Notes API v1/v1.4 + OCS, and the photos API under `/ocphotos-api/`).

Design spec: [`docs/SPEC.md`](https://github.com/gnacho/ocapps/blob/HEAD/docs/SPEC.md).
Deployment and migration from the old services:
[`deploy/README.md`](https://github.com/gnacho/ocapps/blob/HEAD/deploy/README.md).

## Mobile clients (Android)

All three apps have their own native Android client (Kotlin + Jetpack Compose,
AGPL-3.0), and all three speak the contract served by this binary:
