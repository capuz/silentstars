---
repo: "slashdevops/machineid"
name: "machineid"
description: "Library and program to provides functionality to generate unique machine identifiers based on hardware characteristics"
readmeQualityOk: true
url: "https://github.com/slashdevops/machineid"
language: "Go"
languages: ["Go"]
languagePcts: [97]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-14T15:59:52Z"
lastCommitAt: "2026-12-27T15:26:25Z"
lastReleaseAt: "2026-09-19T19:00:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 82
undervaluedScore: 38
maintainers: ["christiangda", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/19bf22d762ab0eb41a59339cfa6292294b23ad5d4d363fd529a203fe5d62ebbd/slashdevops/machineid"
fundingLinks: ["LIBERAPAY:https://liberapay.com/christiangda", "PATREON:https://patreon.com/christiangda", "CUSTOM:https://paypal.me/slashdevops"]
discussionCount: 1
---

# 🆔 machineid

**Deterministic, hardware-derived machine identifiers for Go. Zero dependencies. One binary.**

`machineid` turns the hardware a program is running on into a stable, opaque identifier. The same machine always produces the same ID; a different machine never does. IDs survive reboots and OS reinstalls, change when the hardware changes, and reveal nothing about the hardware itself.

Use it for **software licensing and activation**, **device fingerprinting**, **per-host telemetry correlation**, **fleet inventory**, or anywhere you need "which machine is this?" answered without a database.

```bash
$ machineid
b5c42832542981af58c9dc3bc241219e780ff7d276cfad05fac222846edb84f7
```

```go
id, err := machineid.New().WithCPU().WithSystemUUID().ID(ctx)
```

---
