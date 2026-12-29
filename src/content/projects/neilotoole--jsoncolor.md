---
repo: "neilotoole/jsoncolor"
name: "jsoncolor"
description: "Colorized streaming JSON output for Go"
readmeQualityOk: true
url: "https://github.com/neilotoole/jsoncolor"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["golang", "go", "json", "color", "colors", "streaming"]
stars: 54
forks: 5
openIssues: 0
closedIssues: 57
watchers: 1
contributors: 4
recentReleases: 3
createdAt: "2021-09-13T01:44:14Z"
lastCommitAt: "2026-12-29T22:51:22Z"
lastReleaseAt: "2026-12-28T11:04:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 59
maintainers: ["neilotoole"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4f2c4012c3bd97b528b88f77b14460f3b85922a3b9553ff4d301301ab308f74/neilotoole/jsoncolor"
---

# `jsoncolor`

Package `neilotoole/jsoncolor` is a drop-in replacement for the standard library's
[`encoding/json`](https://pkg.go.dev/encoding/json) that emits colorized JSON, in the
style of [`jq`](https://jqlang.github.io/jq/).

Colorization and indentation are performed inline in the encoder, in a single pass over
the value, which makes indented output faster than indenting with `encoding/json` (see
[Benchmarks](#benchmarks)). Color is opt-in per `Encoder`, honors `NO_COLOR` and
`FORCE_COLOR`, and works on Windows via
[`mattn/go-colorable`](https://github.com/mattn/go-colorable).

Package `neilotoole/jsoncolor/v2` is a drop-in replacement for
[`encoding/json/v2`](https://pkg.go.dev/encoding/json/v2) that emits colorized JSON. It is a
development preview. The two packages share one palette type, so one palette colors output from
both.

From the example [`jc`](https://github.com/neilotoole/jsoncolor/blob/HEAD/cmd/jc/main.go) app:

## Usage

Get the package per the normal mechanism (requires Go `1.27`+):

```shell
go get -u github.com/neilotoole/jsoncolor
```
