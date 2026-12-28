---
repo: "OhataKenji/zelith"
name: "zelith"
description: "A local-first Bazel GUI client. Explore targets and dependencies, run builds and tests, and analyze build history."
readmeQualityOk: true
url: "https://github.com/OhataKenji/zelith"
homepage: "https://ohatakenji.github.io/zelith/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [39, 35]
topics: ["bazel"]
stars: 17
forks: 1
openIssues: 10
closedIssues: 10
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-10-15T03:06:17Z"
lastCommitAt: "2026-12-28T12:15:06Z"
lastReleaseAt: "2026-12-25T11:31:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 50
maintainers: ["OhataKenji", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/05d0fc177c7f88f9150f975c5ec0161a49487e0368d2405ddbc810d626fa10f7/OhataKenji/zelith"
---

## Getting Started

> **Warning**
>
> Zelith is in development. Expect breaking changes.

### Install

Zelith requires Bazelisk or Bazel on your `PATH`.

```sh
brew tap ohatakenji/zelith https://github.com/OhataKenji/zelith.git
brew install --cask ohatakenji/zelith/zelith
```

Or [download a release](https://github.com/OhataKenji/zelith/releases) for macOS (Apple Silicon) or Linux (x86_64 or ARM64).

### Open a workspace

1. Click Choose folder… and select the root of a Bazel workspace you trust.
2. For large workspaces, narrow Target patterns to a package tree such as `//app/...`.
3. Click Open workspace, then select a target under Targets to build, test, or run.

Package builds and tests can include targets outside the list.

Zelith saves events sent to its local Build Event Service (BES).
It also copies Bazel profiles, logs from failed tests, and compact execution logs when available.
See [Zelith’s security boundaries](https://github.com/OhataKenji/zelith/blob/HEAD/docs/security.md) for details.
