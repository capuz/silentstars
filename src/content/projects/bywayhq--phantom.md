---
repo: "bywayhq/phantom"
name: "phantom"
description: "HTTP client with explicit control over TCP, TLS, HTTP/2 and HTTP/3 fingerprints."
readmeQualityOk: true
url: "https://github.com/bywayhq/phantom"
homepage: "https://crates.io/crates/phantom-http"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [69, 23]
topics: ["browser-fingerprinting", "http-client", "http2", "http3", "quic", "rust", "tls"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-18T00:11:46Z"
lastCommitAt: "2026-12-29T22:48:45Z"
lastReleaseAt: "2026-12-02T08:30:50Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 62
maintainers: ["0xARYA", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/367c57e7893ca891b4c8a2cc746334c51774578ec3f09d5311888dda1765b9be/bywayhq/phantom"
---

# Phantom

A Rust HTTP client with browser connection settings and ordered request headers.

Choose a Chrome, Firefox, Edge, Brave, or Opera profile, then send requests over
HTTP/1.1, HTTP/2, or HTTP/3. Phantom gives you control over the TLS handshake,
protocol settings, and header order without running a browser. It does not
execute JavaScript or render pages.

## Try it

Use Rust 1.88 or newer. The native TLS build needs Git, CMake, Clang, and a C++
toolchain. Windows also needs NASM and the Visual C++ build tools. See
[Getting started](https://docs.rs/phantom-http/latest/phantom/guide/getting_started/index.html)
for setup details.

```toml
[dependencies]
phantom = { package = "phantom-http", version = "0.8" }
tokio = { version = "1", features = ["macros", "rt", "net", "time"] }
```
