---
repo: "WasmEdge/wasmedge-rust-sdk"
name: "wasmedge-rust-sdk"
description: "Embed WasmEdge functions in a Rust host app"
readmeQualityOk: true
url: "https://github.com/WasmEdge/wasmedge-rust-sdk"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 37
forks: 24
openIssues: 9
closedIssues: 27
watchers: 4
contributors: 11
recentReleases: 1
createdAt: "2023-05-22T19:16:21Z"
lastCommitAt: "2026-12-22T08:57:00Z"
lastReleaseAt: "2026-10-15T14:03:03Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 88
undervaluedScore: 62
maintainers: ["hydai", "dm4", "shipitdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/c4fff75c6d552fdb0ebf796c644f5fe6ccc882aff0ee099089dfd1c0432c90ff/WasmEdge/wasmedge-rust-sdk"
---

# WasmEdge Rust SDK

WasmEdge Rust SDK provides idiomatic [Rust](https://www.rust-lang.org/) language bindings for [WasmEdge](https://wasmedge.org/)

**Notice:** This project is still under active development and not guaranteed to have a stable API.

- [WasmEdge website](https://wasmedge.org/)
- [WasmEdge Docs](https://wasmedge.org/docs/)
- [WasmEdge GitHub Page](https://github.com/WasmEdge/WasmEdge)
- [WasmEdge Rust SDK GitHub Page](https://github.com/WasmEdge/wasmedge-rust-sdk)
- [WasmEdge Rust SDK Examples](https://github.com/WasmEdge/wasmedge-rust-sdk/blob/HEAD/examples/README.md)

## Quick Start

The easiest way to get started is with the `bundled` feature, which automatically downloads and statically links the WasmEdge library into your binary. No separate installation required.

### Add Dependencies

Add the following to your `Cargo.toml`:

```toml
[dependencies]
wasmedge-sdk = { version = "0.18.2", features = ["bundled"] }
```

This creates a fully self-contained executable with no runtime dependencies. Your binary will work on any compatible Linux system without needing WasmEdge installed.
