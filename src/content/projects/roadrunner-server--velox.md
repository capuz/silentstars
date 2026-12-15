---
repo: "roadrunner-server/velox"
name: "velox"
description: "🧱 Automated build system for the RR with custom plugins."
readmeQualityOk: true
url: "https://github.com/roadrunner-server/velox"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["build-system", "roadrunner", "velox"]
stars: 25
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2021-12-21T21:08:58Z"
lastCommitAt: "2026-12-15T15:06:48Z"
lastReleaseAt: "2022-07-18T10:02:35Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 58
maintainers: ["rustatian", "dependabot[bot]", "roadrunner-gh-app[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/be3bc0474aa77e19c9a0b6ffe42507b1815932eddcd82dad2817d11c82047dd3/roadrunner-server/velox"
fundingLinks: ["GITHUB:https://github.com/roadrunner-server"]
---

# Velox

Velox builds a custom RoadRunner binary from the plugin list in `velox.toml`. It downloads the RoadRunner source for the requested ref, renders `container/plugins.go`, applies the requested plugin versions plus any `replace` and `exclude` directives through `go mod edit`, runs `go mod tidy`, and compiles the binary with `go build`.

Documentation: [docs.roadrunner.dev/customization/build](https://docs.roadrunner.dev/customization/build).

## Installation

`vx` runs the `go` command to build RoadRunner, so install Go 1.27 or later. The container image includes Go.

### Go

```bash
go install github.com/roadrunner-server/velox/v3/cmd/vx@latest
```

Migration: releases before v3 install from `github.com/roadrunner-server/velox/v2025/cmd/vx`.

### Release archive

Each release has a `velox-<version>-<os>-<arch>.tar.gz` archive for `linux` and `darwin` on `amd64` and `arm64`. The archive holds `vx`, the sample `velox.toml`, `README.md`, and `LICENSE`:

```bash
curl -fsSL https://github.com/roadrunner-server/velox/releases/download/v3.5.0/velox-3.5.0-linux-amd64.tar.gz | tar -xz
./velox-3.5.0-linux-amd64/vx --version
```
