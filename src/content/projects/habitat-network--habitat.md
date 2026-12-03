---
repo: "habitat-network/habitat"
name: "habitat"
description: "Habitat is building a protocol and platform for organizations to own their data."
readmeQualityOk: true
url: "https://github.com/habitat-network/habitat"
homepage: "https://habitat.network"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [61, 36]
stars: 46
forks: 4
openIssues: 1
closedIssues: 48
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2025-11-17T00:10:18Z"
lastCommitAt: "2026-12-03T02:23:02Z"
lastReleaseAt: "2026-11-17T23:26:17Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 63
maintainers: ["sashankg", "renovate[bot]", "arushibandi"]
openGraphImageUrl: "https://opengraph.githubassets.com/da4fca9944cc7720c2192c4269d223a8ab0e3251a15605b2d5ec7ca399d0e2ef/habitat-network/habitat"
---

# Habitat

> **Warning**
>
This repository is under active development and may introduce breaking changes. Please reach out on Bluesky @habitat.network for up-to-date information and any usage questions.

Habitat is a central hub for an organization to manage its data and connected applications. It is built on [AT Protocol](https://github.com/habitat-network/habitat/blob/HEAD/external/atproto) and the new [permissioned data (Atproto spaces)](https://github.com/habitat-network/habitat/blob/HEAD/external/proposals/atproto-proposals/). It implements the [interoperable groups standard](https://github.com/habitat-network/habitat/blob/HEAD/external/atgrp-spec) so applications can parse the organization and its members, permissions, and records.

## Environment Setup

All external tools are managed by [proto](https://moonrepo.dev/docs/proto) which installs the correct versions declared in [.prototools](https://github.com/habitat-network/habitat/blob/HEAD/.prototools). To get setup, run:

```
bash <(curl -fsSL https://moonrepo.dev/install/proto.sh)
proto install
```
