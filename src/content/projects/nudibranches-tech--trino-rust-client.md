---
repo: "nudibranches-tech/trino-rust-client"
name: "trino-rust-client"
description: "A trino client library written in Rust."
readmeQualityOk: true
url: "https://github.com/nudibranches-tech/trino-rust-client"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["rust", "trino"]
stars: 15
forks: 13
openIssues: 1
closedIssues: 5
watchers: 1
contributors: 25
recentReleases: 0
createdAt: "2024-12-08T17:52:33Z"
lastCommitAt: "2026-12-16T09:11:02Z"
lastReleaseAt: "2026-02-19T19:41:25Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 84
undervaluedScore: 48
maintainers: ["harksin", "maltesander", "sbernauer"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c483bd9688e95ba49f80b0f15f1eaaaa1a7b2986c89dd7c84e7a4b44ee240e9/nudibranches-tech/trino-rust-client"
---

# Trino rust client

A [trino](https://trino.io/) client library written in rust.

This project have been forked on 08/12/24 from the great : [prusto](https://github.com/nooberfsh/prusto)
made by @nooberfsh.

Fork rationale  :
- Remove presto support
- Add advanced trino features.
- Rename things as "trino"

## Features

### authn:
- Basic Auth
- Jwt Auth
- Interactive OAuth2 (browser-based)

### protocols:
- Spooling Protocol (for efficient large result set handling)

### tls:
- Selectable rustls crypto provider (`aws-lc-rs`, `ring`, or bring your own)

## Installation

```toml
# Cargo.toml
[dependencies]
trino-rust-client = "0.12.0"

# For spooling protocol support
trino-rust-client = { version = "0.12.0", features = ["spooling"] }
```

### TLS provider

HTTPS goes through [rustls](https://docs.rs/rustls); the cryptographic provider
behind it is picked with a cargo feature. One of them is required — a build with
none fails with a `compile_error!`.
