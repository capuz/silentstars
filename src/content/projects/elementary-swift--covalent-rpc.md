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
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-11-19T11:22:18Z"
lastCommitAt: "2026-11-30T15:19:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 26
maintainers: ["sliemeobn"]
openGraphImageUrl: "https://opengraph.githubassets.com/0236eaa7f18bbc60a735cf16fe6480c4f0479cc7b1b9b2531513696f163d320e/elementary-swift/covalent-rpc"
fundingLinks: ["GITHUB:https://github.com/sliemeobn", "OPEN_COLLECTIVE:https://opencollective.com/elementaryui"]
---

# CovalentRPC - Distributed actors over HTTP

Define your API as a Swift protocol, implement it as a [distributed actor](https://developer.apple.com/documentation/distributed) on the server, and call it from any client. No schema, no codegen.

Works with Embedded Swift in the browser!

> **Warning**
>
> **Early proof of concept. Not ready for use.**
> No releases yet. The API and the wire format will change without notice. Requires a Swift `main` snapshot and the experimental `NewCodable` branch of swift-foundation.

## Live demo

[**>> TreasureHunt <<**](https://treasure-hunt.examples.elementary.codes) is a browser game that calls its server on AWS Lambda. Source in [Examples/TreasureHunt](https://github.com/elementary-swift/covalent-rpc/blob/HEAD/Examples/TreasureHunt).

## What it looks like

**Shared:** the contract.

```swift
@Resolvable
public protocol DeepThought: RPCService {
    distributed func answer(to question: String) async throws -> Int
}

extension DeepThought {
    public static var serviceName: String { "deep-thought" }
}
```

**Server:** implement it.
