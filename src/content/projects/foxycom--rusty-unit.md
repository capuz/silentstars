---
repo: "foxycom/rusty-unit"
name: "rusty-unit"
description: "RustyUnit - automated generator of test suites for Rust crates"
readmeQualityOk: true
url: "https://github.com/foxycom/rusty-unit"
language: "C"
languages: ["C"]
languagePcts: [85]
topics: ["rust", "test-automation", "test-generation", "testing-tools"]
stars: 9
forks: 4
openIssues: 1
closedIssues: 43
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2021-06-29T09:42:17Z"
lastCommitAt: "2026-12-05T12:20:46Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 62
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/95c83710799f03e9cfa679fab634afea66a765bc8132ef85792798311a51ea72/foxycom/rusty-unit"
---

# RustyUnit — native Rust workspace

Search-based unit-test generation for Rust, being modernized in small verified steps.
The active implementation is entirely Rust, using the single nightly pinned in
[rust-toolchain.toml](https://github.com/foxycom/rusty-unit/blob/HEAD/rust-toolchain.toml). No Java/Gradle or server process is
required for the modern pipeline.

## Active code

| Package | Location | Responsibility |
| --- | --- | --- |
| `rusty-unit-core` | [crates/core](https://github.com/foxycom/rusty-unit/blob/HEAD/crates/core/README.md) | Models, graphs, distances, trace parsing and fitness; no compiler internals |
| `rusty-unit-driver` | [compiler/driver](https://github.com/foxycom/rusty-unit/blob/HEAD/compiler/driver/README.md) | rustc callbacks, HIR/MIR adaptation and instrumentation |
| `rusty-unit-engine` | [crates/engine](https://github.com/foxycom/rusty-unit/blob/HEAD/crates/engine/README.md) | Native CLI, test execution and initial batch random search |
