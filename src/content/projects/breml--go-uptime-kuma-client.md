---
repo: "breml/go-uptime-kuma-client"
name: "go-uptime-kuma-client"
description: "Go Client for Uptime Kuma API"
readmeQualityOk: true
url: "https://github.com/breml/go-uptime-kuma-client"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 17
forks: 8
openIssues: 5
closedIssues: 187
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-09-27T12:30:10Z"
lastCommitAt: "2026-12-05T11:30:39Z"
lastReleaseAt: "2026-07-25T07:25:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 72
maintainers: ["breml", "dependabot[bot]", "nett00n"]
openGraphImageUrl: "https://opengraph.githubassets.com/e55733a453ec37b8277c597073b24d6e054c9943a68d65ba4a4092fe89e8f223/breml/go-uptime-kuma-client"
---

# go-uptime-kuma-client

Go client library for the Uptime Kuma API using Socket.IO for real-time communication.

## Installation

```bash
go get github.com/breml/go-uptime-kuma-client
```

## Requirements

Uptime Kuma 2.x and 3.x, tested against 2.5.13, 3.0.0-beta.4 and the 3.0
nightly image. The two lines authenticate differently, see
[Authentication](#authentication); the client detects which one it talks to.

Uptime Kuma 1.x is not supported and connecting to it is not expected to work.
It speaks a different login protocol: it never announces `loginRequired`, so the
client cannot tell a server that wants a login from one that does not, and it
reports rejected logins with untranslated messages that the client does not map
to its sentinel errors.
