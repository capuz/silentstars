---
repo: "rushikeshg25/cool-code"
name: "cool-code"
description: "cli coding Harness"
readmeQualityOk: true
url: "https://github.com/rushikeshg25/cool-code"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["cli-tool", "harness"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2025-07-17T03:12:44Z"
lastCommitAt: "2026-12-29T15:43:41Z"
lastReleaseAt: "2026-10-31T18:55:43Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 88
undervaluedScore: 75
maintainers: ["rushikeshg25", "dependabot[bot]", "rushikesh-deskera"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd21e772bc8551997e1e677b2568571480be9afa0d3cc4fd43336549f88e6fdf/rushikeshg25/cool-code"
---

**Cool-Code** helps you trace a bug, plan a fix and run the tests from your
terminal. It searches files as it works, so you can start in any project
without building an index. Use the interactive terminal for a conversation
or run a single prompt from a script.

## Quickstart

Download a [release](https://github.com/rushikeshg25/cool-code/releases/latest)
for Linux or macOS (x64 and Arm64) or Windows (x64). Extract the archive,
rename the executable to `cool-code` (`cool-code.exe` on Windows) and put it
on your `PATH`. Each archive has a SHA-256 checksum, a Sigstore bundle and
an SPDX software bill of materials.

To install with Go, put the directory reported by `go env GOBIN` on your
`PATH`. If that setting is empty, use `$(go env GOPATH)/bin`.

```sh
go install github.com/rushikeshg25/cool-code@latest
cool-code --version
```

From your project root, try a local scan. It lists detected languages,
frameworks, entry points and scripts without contacting a model. By default,
it caches the result in `.coolcode.scan.json`. Use `--refresh` after changes.

```sh
cool-code scan --refresh
```

Start a read-only session for your first question.

```sh
cool-code --mode ask
```
