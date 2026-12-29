---
repo: "amikai/testkit"
name: "testkit"
description: "httptest-style Go test doubles for network protocols."
readmeQualityOk: true
url: "https://github.com/amikai/testkit"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["go", "httptest", "netconf", "ntp", "radius", "smtp", "snmp", "synctest", "syslog", "testing"]
stars: 6
forks: 0
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-02T10:19:01Z"
lastCommitAt: "2026-12-29T17:05:50Z"
lastReleaseAt: "2026-12-24T04:12:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 56
maintainers: ["amikai"]
openGraphImageUrl: "https://opengraph.githubassets.com/173600a719a69a7acea3c71b954db05930adf736f40afb8a4cf9130a3161026e/amikai/testkit"
---

# testkit

Deterministic virtual networking and fault injection for Go's `testing/synctest` ([`wiretest`](https://github.com/amikai/testkit/blob/HEAD/wiretest)), plus 11 `httptest`-style network protocol test doubles.

The root module requires Go 1.26+ and depends only on the Go standard library and `golang.org/x`. `wiretest` itself has zero external dependencies.

## Deterministic virtual network (`wiretest`)

[`wiretest`](https://github.com/amikai/testkit/blob/HEAD/wiretest) replaces OS sockets with in-memory TCP and UDP transports built for `testing/synctest`:
