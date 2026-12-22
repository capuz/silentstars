---
repo: "SimonWaldherr/tinySQL"
name: "tinySQL"
description: "a lightweight, educational SQL database engine written in pure Go. It implements a comprehensive subset of SQL features using only Go's standard library, making it perfect for learning database internals."
readmeQualityOk: true
url: "https://github.com/SimonWaldherr/tinySQL"
homepage: "https://simonwaldherr.github.io/tinySQL/"
language: "Go"
languages: ["Go"]
languagePcts: [89]
topics: ["database", "database-engine", "example", "golang", "hacktoberfest-accepted", "learning", "sql"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-09-27T18:50:38Z"
lastCommitAt: "2026-12-22T08:31:54Z"
lastReleaseAt: "2026-07-03T16:13:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 67
maintainers: ["SimonWaldherr"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c18e0977902b972202df20c1d726eabad0396c6db1f7ad93624b438ee3d07a2/SimonWaldherr/tinySQL"
---

# tinySQL

tinySQL is an embedded SQL engine with in-memory and persistent storage.
It supports joins, recursive CTEs, window functions, full-text and vector
search, and geospatial queries. Use it from Go, C, Python, Rust, or Swift, or
run it in the browser with WebAssembly.

[Browser playground](https://simonwaldherr.github.io/tinySQL/) ·
[Documentation](https://github.com/SimonWaldherr/tinySQL/blob/HEAD/docs/README.md)

## Get started

Building or embedding tinySQL requires Go **1.27.3 or newer**.

### Run a query from a checkout

```sh
go run ./cmd/tinysql -mode csv :memory: "SELECT 'hello' AS message;"
```

See the [CLI guide](https://github.com/SimonWaldherr/tinySQL/blob/HEAD/docs/cli-guide.md#run-a-script) for SQL files, output
formats, and persistent databases.

### Embed in a Go application

From your Go module, add tinySQL.

```bash
go get github.com/SimonWaldherr/tinySQL@latest
```

This program creates an in-memory database and queries it with a bound
parameter.
