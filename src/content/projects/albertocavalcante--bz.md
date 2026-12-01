---
repo: "albertocavalcante/bz"
name: "bz"
description: "CLI for Bzlmod — manage Bazel module dependencies, query registries, audit vulnerabilities, and generate SBOMs"
readmeQualityOk: true
url: "https://github.com/albertocavalcante/bz"
homepage: "https://albertocavalcante.github.io/bz/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["bazel", "bzlmod", "cli", "dependency-management", "go", "sbom"]
stars: 9
forks: 0
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-23T07:14:40Z"
lastCommitAt: "2026-12-01T12:00:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 84
undervaluedScore: 59
maintainers: ["albertocavalcante", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dc3602ad91cfd7b718cb7be333b41e635c39843efe77a91c91c76a6625cd01f/albertocavalcante/bz"
discussionCount: 0
---

# bz

A CLI for Bzlmod - Bazel's module system.

Manage MODULE.bazel dependencies, query the Bazel Central Registry, and streamline your Bazel module workflow.

## Features

- **Module Management** - Add, remove, list, and update dependencies in MODULE.bazel
- **Dependency Insights** - Visualize dependency graphs, analyze why modules are included
- **Security Scanning** - Audit dependencies for vulnerabilities, check license compliance
- **SBOM Generation** - Generate SPDX or CycloneDX software bills of materials
- **Air-gap Support** - Full offline mode with local cache for disconnected environments
- **Registry Sync** - Mirror modules from BCR to internal registries with Starlark config

## Installation

Choose a published `v0.1.0-rc.N` from [GitHub Releases](https://github.com/albertocavalcante/bz/releases).
Download the archive for your platform or install the same tag with Go. For example, for `v0.1.0-rc.1`:

```bash
go install github.com/albertocavalcante/bz@v0.1.0-rc.1
```

See the [installation guide](https://albertocavalcante.github.io/bz/installation/) for checksum verification and source builds.
