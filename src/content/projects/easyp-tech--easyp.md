---
repo: "easyp-tech/easyp"
name: "easyp"
description: "Protocol Buffers CLI: lint, breaking-change detection, code generation and package management"
readmeQualityOk: true
url: "https://github.com/easyp-tech/easyp"
homepage: "https://easyp.tech"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["cli", "codegen", "easyp", "go", "grpc", "linter", "protobuf", "protocol-buffers"]
stars: 235
forks: 21
openIssues: 4
closedIssues: 57
watchers: 4
contributors: 18
recentReleases: 0
createdAt: "2023-10-15T14:20:03Z"
lastCommitAt: "2026-12-05T18:40:20Z"
lastReleaseAt: "2024-12-30T19:41:13Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 42
maintainers: ["Yakwilik", "ZergsLaw", "yaroher"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f7a72d0492b66c8e8bfaf6e9f3578d0fc4b6797ca2621284c18c7c3a376ca5b/easyp-tech/easyp"
---

# EasyP

**Modern Protocol Buffers toolkit for streamlined development workflows**

The `easyp` CLI is a comprehensive tool for working with [Protocol Buffers](https://protobuf.dev). It provides:

- A **linter** that enforces good API design choices and structure
- A **breaking change detector** that ensures compatibility at the source code level
- A **generator** that invokes plugins based on configuration files
- A **package manager** with Git-based dependency management
- **Integration with remote plugins** for consistent, isolated execution

## Installation

The current release is **v1**. Projects still on v0 can preview and apply the
move with `easyp migrate` (see [Quick Start](#quick-start)).

### Homebrew

You can install `easyp` and `easyp-mcp` using [Homebrew](https://brew.sh) (macOS or Linux):

```sh
brew install easyp-tech/tap/easyp
```

### Install Script (Linux, macOS & CI/CD)

Install the latest release (`easyp` and `easyp-mcp`) into `~/.local/bin` with SHA-256 checksum verification:

```sh
curl -fsSL https://easyp.tech/install.sh | sh
```

Pin a specific release and destination directory in CI/CD:
