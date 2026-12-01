---
repo: "tunamaguro/sqlc-gen-rust"
name: "sqlc-gen-rust"
description: "sqlc plugin for Rust database crates"
readmeQualityOk: true
url: "https://github.com/tunamaguro/sqlc-gen-rust"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 46
forks: 7
openIssues: 7
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-06-29T00:41:51Z"
lastCommitAt: "2026-12-01T11:58:19Z"
lastReleaseAt: "2025-10-05T15:14:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 29
maintainers: ["dependabot[bot]", "tunamaguro"]
openGraphImageUrl: "https://opengraph.githubassets.com/13bc9095bebe1cb94c1b40966d02ca7de09d22235db461d8975e82d7f0163084/tunamaguro/sqlc-gen-rust"
---

# sqlc-gen-rust

sqlc plugin for Rust database crates.

## Usage

Add the following to your configuration file to use this plugin.

```yaml
version: "2"
plugins:
  - name: sqlc-gen-rust
    wasm:
      url: https://github.com/tunamaguro/sqlc-gen-rust/releases/download/v0.1.12/sqlc-gen-rust.wasm
      sha256: f434350fd09a485a3c9e94df4808c2d58f7f817937ed2e0654e9180eb96aa9ff
sql:
  - schema: schema.sql
    queries: queries.sql
    engine: postgresql
    codegen:
      - plugin: sqlc-gen-rust
        out: src/
```

## Supported crates

- [postgres](https://crates.io/crates/postgres)
- [tokio-postgres](https://crates.io/crates/tokio-postgres)
- [deadpool-postgres](https://crates.io/crates/deadpool-postgres)
- [sqlx-postgres](https://docs.rs/sqlx/latest/sqlx/postgres/index.html)
- [sqlx-mysql](https://docs.rs/sqlx/latest/sqlx/mysql/index.html)
- [sqlx-sqlite](https://docs.rs/sqlx/latest/sqlx/sqlite/index.html)
- [rusqlite](https://docs.rs/rusqlite/latest/rusqlite/)
