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
stars: 118
forks: 1
openIssues: 3
closedIssues: 57
watchers: 1
contributors: 5
recentReleases: 8
createdAt: "2026-08-03T21:59:37Z"
lastCommitAt: "2026-12-21T15:46:11Z"
lastReleaseAt: "2026-12-12T22:20:20Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 92
undervaluedScore: 38
maintainers: ["TristanKruse", "LukasNiessen", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f580d459952d1592214c501dfdcfb51d291c021fe5955f9ed7cdef89e26221ea/dragonsec-ai/ArchUnitRust"
---

# ArchUnitRust - Architecture Testing

Enforce architecture rules in Rust with ordinary Cargo tests. Catch dependency cycles, keep
database code out of your API, and check that modules follow your architecture diagram.
When a rule fails, the test output shows the files and references responsible.

[Quickstart](#-5-min-quickstart) • [Demo](#-demo) • [Use cases](#-use-cases) • [Examples](#-example-projects) • [Features](#-features) • [Contributing](#-contributing) • [User guide](https://dragonsec-ai.github.io/ArchUnitRust/) • [API reference](https://dragonsec-ai.github.io/ArchUnitRust/api/archunit/)

The [1.x compatibility contract](https://dragonsec-ai.github.io/ArchUnitRust/compatibility.html)
covers the supported Rust API, analysis defaults, and report formats.
See the [Cargo workspace quickstart](https://dragonsec-ai.github.io/ArchUnitRust/#cargo-workspace-quickstart)
for a two-crate example and the [upgrade guide](https://dragonsec-ai.github.io/ArchUnitRust/migration.html)
when moving from 0.0.4. Paths inside macros and attributes now count as dependencies, so an
upgrade can report new violations, and failure messages have a new format.
