---
repo: "damonto/euicc-go"
name: "euicc-go"
description: "Go implementation of the eUICC profile management protocol"
readmeQualityOk: true
url: "https://github.com/damonto/euicc-go"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["esim", "euicc", "sgp22"]
stars: 31
forks: 21
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-02-24T07:10:09Z"
lastCommitAt: "2026-12-22T08:56:01Z"
lastReleaseAt: "2025-03-28T03:14:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 83
undervaluedScore: 43
maintainers: ["damonto", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e45fb93ce0b159cbfa391840dcbd2619682400935e5f88528be39bea2030fb5e/damonto/euicc-go"
---

# eUICC Go

`euicc-go` is a Go library for managing eSIM profiles with the GSMA SGP.22 v2.x protocols.
Use the Local Profile Assistant (`lpa`) to read a card, download and manage profiles,
discover pending downloads through SM-DS, and deliver notifications to an SM-DP+.

## Terminal tool

The [euicc application](https://github.com/damonto/euicc-go/blob/HEAD/cmd/euicc/README.md) provides a terminal UI and a scriptable CLI for Linux PC/SC readers and QMI modems.
It has its own Go module. To install it from this checkout, run `(cd cmd/euicc && go install .)`.
Run `euicc` for the TUI or `euicc --help` for CLI commands.

## Quick start

You need Go 1.26.3 or later and access to an eUICC. This example uses a PC/SC reader
and prints the card's EID and installed profiles. Add the dependencies to your Go module.

```sh
go get github.com/damonto/euicc-go/lpa github.com/damonto/euicc-go/driver/ccid
```

Save this as `main.go` and run `go run . "your PC/SC reader name"`. To discover reader
names programmatically, call `ccid.New().ListReaders()`.
