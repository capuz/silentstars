---
repo: "defgenx/gxid"
name: "gxid"
description: "A Gleam implementation of xid"
readmeQualityOk: true
url: "https://github.com/defgenx/gxid"
language: "Gleam"
languages: ["Gleam"]
languagePcts: [100]
topics: ["gleam", "gleam-lang", "gleam-language"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-11-14T16:13:18Z"
lastCommitAt: "2026-12-01T23:58:42Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 33
maintainers: ["defgenx"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bb2bcbb720683cf619a66708f3c892c7d72064330e79fa433468b3b03721286/defgenx/gxid"
---

# gxid

A Gleam implementation of xid

## Quick start

```sh
gleam run   # Run the project
gleam test  # Run the tests
gleam shell # Run an Erlang shell
```

## Releasing

Commits on `master` follow [Conventional Commits](https://www.conventionalcommits.org/).
On every push to `master`, [release-please](https://github.com/googleapis/release-please)
opens or updates a release pull request that bumps `gleam.toml` and `CHANGELOG.md`.
Merging it tags the version, creates the GitHub release and publishes the package to Hex.

## Installation

This package can be added to your Gleam project:

```sh
gleam add gxid
```

and its documentation can be found at <https://hexdocs.pm/gxid>.

## Usage

### Generate a new XID

```gleam
import gxid.{type XID}

let xid: XID = gxid.new()
let str_xid = gxid.string(xid)
```

`gxid.new()` can be called from any number of processes at once; no process needs to be started first.

### From an existing XID

```gleam
import gxid

let assert Ok(xid) = gxid.parse("9m4e2mr0ui3e8a215n4g")

gxid.time(xid)       // 1300816219, seconds since the Unix epoch
gxid.machine_id(xid) // 6354054
gxid.pid(xid)        // 58408
gxid.counter(xid)    // 4271561
```
