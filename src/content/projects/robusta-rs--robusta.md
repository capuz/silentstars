---
repo: "robusta-rs/robusta"
name: "robusta"
description: "☕ A fast, Rust-native Java formatter and linter."
readmeQualityOk: true
url: "https://github.com/robusta-rs/robusta"
homepage: "https://robusta.rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["formatter", "java", "linter", "parser"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-10-24T15:30:04Z"
lastCommitAt: "2026-12-16T14:43:10Z"
lastReleaseAt: "2026-12-13T16:17:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 54
maintainers: ["ThomasRopke", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/45b343af6aaf4572d890f8f462c2b9f56cc7e8e1ea95f5494a481e1361fb424a/robusta-rs/robusta"
---

## ☕ Robusta

A fast, Rust-native Java formatter and linter. Robusta is one native executable with no JVM to start, takes its formatting and lint settings from the nearest `robusta.yaml` above each file, and runs the same way on a developer machine and in CI. Gradle and Maven plugins fetch that executable for the running platform so a build can call it directly.

Robusta formats and lints in one binary. **Formatting** is deterministic and idempotent. **Linting** analyzes each file on its own, so it is deterministic, needs no build information, and is safe to enforce in CI.

Robusta is a DX toolchain, not a correctness analyzer — comprehensive semantic analysis stays with SonarQube, Error Prone, and SpotBugs. Fixes never raise the source language level: no fix makes Java 8 code need a later release.

Robusta follows [Oxc](https://oxc.rs)'s architecture and project structure and ports parts of its Rust implementation. [google-java-format](https://github.com/google/google-java-format) helped shape Robusta's Java layout and Javadoc formatting.

Thanks to the Oxc and google-java-format teams.

For more information, check out our website at [robusta.rs](https://robusta.rs).
