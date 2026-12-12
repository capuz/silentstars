---
repo: "testcontainers/testcontainers-rs-modules-community"
name: "testcontainers-rs-modules-community"
description: "Community maintained modules for Testcontainers for Rust"
readmeQualityOk: true
url: "https://github.com/testcontainers/testcontainers-rs-modules-community"
homepage: "https://docs.rs/crate/testcontainers-modules/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["rust", "testcontainers", "testcontainers-rust", "testing"]
stars: 182
forks: 94
openIssues: 18
closedIssues: 31
watchers: 5
contributors: 66
recentReleases: 0
createdAt: "2023-06-07T11:39:51Z"
lastCommitAt: "2026-12-12T18:48:22Z"
lastReleaseAt: "2024-01-24T21:42:54Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 67
undervaluedScore: 30
maintainers: ["mervyn-mccreight", "dependabot[bot]", "DDtKey"]
openGraphImageUrl: "https://opengraph.githubassets.com/8283b471bb373c991a9242e7000377af81983da825bfafd7b08aac95543eca1e/testcontainers/testcontainers-rs-modules-community"
---

# testcontainers-modules

Community maintained modules for [testcontainers]

Provides modules to use for testing components in accordance with [testcontainers-rs].
Every module is treated as a feature inside this crate.

## Usage

1. Depend on [testcontainers-modules] with necessary features (e.g `postgres`, `minio` and etc)
    - Enable `blocking` feature if you want to use modules within synchronous tests (feature-gate for `SyncRunner`)
2. Then start using the modules inside your tests with either `AsyncRunner` or `SyncRunner`

Simple example of using `postgres` module with `SyncRunner` (`blocking` and `postgres` features enabled):

```rust,ignore
use testcontainers_modules::{postgres, testcontainers::runners::SyncRunner};

#[test]
fn test_with_postgres() {
    let container = postgres::Postgres::default().start().unwrap();
    let host_ip = container.get_host().unwrap();
    let host_port = container.get_host_port_ipv4(5432).unwrap();
}
```

**Note**: you don't need to explicitly depend on `testcontainers` as it's re-exported dependency
of `testcontainers-modules` with aligned version between these crates.
For example:
