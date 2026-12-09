---
repo: "webrpc/ridlfmt"
name: "ridlfmt"
description: "Formatter for RIDL file"
readmeQualityOk: true
url: "https://github.com/webrpc/ridlfmt"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 6
forks: 0
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 6
recentReleases: 1
createdAt: "2024-04-10T00:04:05Z"
lastCommitAt: "2026-12-09T17:14:19Z"
lastReleaseAt: "2026-09-29T07:15:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 56
maintainers: ["david-littlefarmer", "VojtechVitek", "pkieltyka"]
openGraphImageUrl: "https://opengraph.githubassets.com/f8defe38d66bb452d3151135e771309bba325fa5a0c2af005a0542574608bd7b/webrpc/ridlfmt"
---

# RIDLFMT

RIDLFMT is a tool for formatting files written in the RIDL format, used by webrpc.

It uses similiar API as `gofmt`

```
ridlfmt -h
usage: ridlfmt [flags] [path...]

    Directory paths format .ridl files recursively (also accepts ./...).

    -h              show help
    -s              sort errors by code
    -v, -version    show version
    -w              write result to (source) file instead of stdout
```

## Installation

You can install RIDLFMT using `go install`:

```bash
go install github.com/webrpc/ridlfmt@latest
```

Homebrew:

```bash
brew install webrpc/tap/ridlfmt
```

Docker:

```bash
docker run -v $PWD:$PWD -w $PWD ghcr.io/webrpc/ridlfmt -w api.ridl
```

Prebuilt binaries are on the [releases page](https://github.com/webrpc/ridlfmt/releases).

## Formatting files and directories

Like `gofmt`, RIDLFMT prints formatted output by default. Use `-w` to update
files in place. Directory arguments recursively select `.ridl` files, skipping
files whose names start with a dot, like `gofmt`. Explicit
file arguments are formatted regardless of their extension. `./...` and
`directory/...` are also supported as recursive directory shortcuts.
