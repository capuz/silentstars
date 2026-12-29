---
repo: "LeJamon/go-xrpl"
name: "go-xrpl"
description: "Golang implementation of XRPL protocol"
readmeQualityOk: true
url: "https://github.com/LeJamon/go-xrpl"
language: "Go"
languages: ["Go"]
languagePcts: [98]
stars: 5
forks: 2
openIssues: 20
closedIssues: 1015
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2025-03-14T15:27:13Z"
lastCommitAt: "2026-12-29T14:26:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 85
maintainers: ["LeJamon", "gamween"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d2028363073d6324b813f32ec5f69cefd9206e5667a353840cfbae68a176241/LeJamon/go-xrpl"
---

# go-xrpl

Go implementation of the [XRP Ledger](https://xrpl.org/) protocol.

go-xrpl is an XRPL client written in Go. It provides the `goxrpl` node daemon,
an importable set of protocol libraries, and developer tools for working with
ledger data. The client can participate in the peer network, process
transactions, maintain ledger state, take part in consensus, and expose
JSON-RPC, WebSocket, and optional gRPC services.

The `v3_5_0` release branch targets private **rippled v3.5.0** at commit
`fc46e966d221aea0b78d9d3088c5c0be4151b79f`. The signed conformance corpus and
final-outcome regressions are pinned to that source. See the [3.5.0 compatibility evidence](https://github.com/LeJamon/go-xrpl/blob/HEAD/docs/release-3.5.0.md).
go-xrpl has its own architecture and software version policy.

> **Important**
>
> go-xrpl is under active development. Review the
> [operator guide](https://github.com/LeJamon/go-xrpl/blob/HEAD/docs/operating.md) and current generated capability catalogs
> before deploying it in production.
