---
repo: "elementary-swift/covalent-rpc"
name: "covalent-rpc"
description: "Distributed actors over HTTP"
readmeQualityOk: true
url: "https://github.com/elementary-swift/covalent-rpc"
language: "Swift"
languages: ["Swift"]
languagePcts: [100]
topics: ["distributed-actors", "embedded-swift", "http", "rpc", "server-side-swift", "swift", "webassembly"]
stars: 25
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2026-11-19T11:22:18Z"
lastCommitAt: "2026-12-10T15:53:11Z"
lastReleaseAt: "2026-12-10T15:54:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 28
maintainers: ["sliemeobn"]
openGraphImageUrl: "https://opengraph.githubassets.com/492bce8151b61f8c8b054882fdaed14ed661521309c0f1f234332ad0e07aa2c0/elementary-swift/covalent-rpc"
fundingLinks: ["GITHUB:https://github.com/sliemeobn", "OPEN_COLLECTIVE:https://opencollective.com/elementaryui"]
---

# CovalentRPC - Distributed actors over HTTP
> 🏷️ Formerly **ActorRPC** (and before that **SwiftRPC**, naming things is hard...)

Define your API as a Swift protocol, implement it as a [distributed actor](https://developer.apple.com/documentation/distributed) on the server, and call it from any client. No schema, no codegen.

Works with Embedded Swift in the browser!

> **Warning**
>
> **Early proof of concept. Not ready for use.**
> Alpha releases only. The API and the wire format will change without notice. Requires a Swift `main` snapshot.
>
> ```swift
> .package(url: "https://github.com/elementary-swift/covalent-rpc.git", exact: "0.1.0-alpha.0")
> ```

## Live demo

[**>> TreasureHunt <<**](https://treasure-hunt.examples.elementary.codes) is a browser game that calls its server on AWS Lambda. Source in [Examples/TreasureHunt](https://github.com/elementary-swift/covalent-rpc/blob/HEAD/Examples/TreasureHunt).

## What it looks like

**Shared:** the contract.
