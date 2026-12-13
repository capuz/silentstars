---
repo: "dragonsec-ai/ArchUnitRust"
name: "ArchUnitRust"
description: "Architecture testing for Rust. Part of ArchUnitEverything."
readmeQualityOk: true
url: "https://github.com/dragonsec-ai/ArchUnitRust"
homepage: "https://dragonsec-ai.github.io/ArchUnitRust/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 97
forks: 1
openIssues: 4
closedIssues: 56
watchers: 1
contributors: 4
recentReleases: 9
createdAt: "2026-08-03T21:59:37Z"
lastCommitAt: "2026-12-13T19:18:25Z"
lastReleaseAt: "2026-12-12T22:20:20Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 39
maintainers: ["TristanKruse", "LukasNiessen", "lukasniessen-bain"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1a2ddaec9ed0ff1459ac2cef49eae5da63b9ae216ced2c3afc0bed567c6033f/dragonsec-ai/ArchUnitRust"
---

# ArchUnitRust - Architecture Testing

Enforce architecture rules in Rust with ordinary Cargo tests. Catch dependency cycles, keep
database code out of your API, and check that modules follow your architecture diagram.
When a rule fails, the test output shows the files and references responsible.

[Quickstart](#-5-min-quickstart) • [Demo](#-demo) • [Use cases](#-use-cases) • [Examples](#-example-projects) • [Features](#-features) • [Contributing](#-contributing) • [User guide](https://dragonsec-ai.github.io/ArchUnitRust/) • [API reference](https://dragonsec-ai.github.io/ArchUnitRust/api/archunit/)

The [1.x compatibility contract](https://dragonsec-ai.github.io/ArchUnitRust/compatibility.html)
covers the supported Rust API, analysis defaults, and report formats.

## ⚡ 5 min Quickstart

### Install

Add [`archunit`](https://crates.io/crates/archunit) as a development dependency. It requires Rust 1.85 or newer.

```console
cargo add --dev archunit@0.0.9
```

You can also add the dependency in `Cargo.toml`.

```toml
[dev-dependencies]
archunit = "0.0.9"
```
