---
repo: "birdayz/fdb-go"
name: "fdb-go"
description: "FoundationDB Ecosystem for Go."
readmeQualityOk: true
url: "https://github.com/birdayz/fdb-go"
homepage: "http://fdb.dev"
language: "Go"
languages: ["Go"]
languagePcts: [90]
topics: ["foundationdb", "foundationdb-client", "sql", "fdb-recordlayer"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 8
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2025-08-04T09:48:44Z"
lastCommitAt: "2026-11-30T12:08:47Z"
lastReleaseAt: "2026-11-07T23:04:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 82
maintainers: ["birdayz"]
openGraphImageUrl: "https://opengraph.githubassets.com/9491d95d92705d5ab34099858a3877d3eb6521170f34ec5e47e36d52c09ed96e/birdayz/fdb-go"
---

# fdb-go - FoundationDB Ecosystem for Go

A native [FoundationDB](https://www.foundationdb.org/) client, a testcontainer, the
[Record Layer](https://github.com/FoundationDB/fdb-record-layer) and an embedded SQL
engine for Go, without cgo. Requires a FoundationDB 7.3 cluster.

```sh
go get fdb.dev@master
```

Or run the examples from a clone, against a disposable cluster in Docker.
Build the `fdb` CLI from the checkout:

```sh
go build -o .tmpbuild/fdb ./cmd/fdb &&
export PATH="$PWD/.tmpbuild:$PATH" &&
FDB_CLUSTER_FILE=$(fdb dev up) &&
export FDB_CLUSTER_FILE &&
go run ./example/sql &&
go run ./example
```

`fdb dev down` removes the cluster. To install the latest released CLI instead, run
`curl -fsSL https://fdb.dev/install.sh | sh` (Linux and macOS) or
`go install fdb.dev/cmd/fdb@latest`; the checkout build includes unreleased changes
on `master`. See the [CLI guide](https://fdb.dev/docs/cli/) for configuration and commands.

Pre-1.0; expect API changes. [Status and known gaps](https://github.com/birdayz/fdb-go/blob/HEAD/STATUS.md). Independent project,
not affiliated with Apple or the FoundationDB project.
