---
repo: "savannstm/marshal-rs"
name: "marshal-rs"
description: "Blazingly fast Ruby-lang's Marshal implementation in Rust."
readmeQualityOk: true
url: "https://github.com/savannstm/marshal-rs"
homepage: "https://crates.io/crates/marshal-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["deserialize", "marshal", "ruby", "serialize", "blazingly-fast", "ruby-marshal", "rust", "rust-crate", "rust-library"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-08-19T16:20:36Z"
lastCommitAt: "2026-12-12T18:44:54Z"
lastReleaseAt: "2025-06-21T09:04:27Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 83
undervaluedScore: 55
maintainers: ["savannstm"]
openGraphImageUrl: "https://opengraph.githubassets.com/664e877ba24657a2da999c07e7905e53f9e74d74c63d3e13b6548e606912ee69/savannstm/marshal-rs"
fundingLinks: ["KO_FI:https://ko-fi.com/savannstm", "CUSTOM:https://boosty.to/mcdeimos"]
---

# marshal-rs

**`marshal-rs` is a BLAZINGLY 🦀🦀 FAST 🔥🔥 `no_std`-capable Rust implementation of Ruby-lang's `Marshal` binary format.**

Ports:

- [C API](https://github.com/savannstm/marshal-rs/blob/HEAD/capi/README.md) ([C17 example](https://github.com/savannstm/marshal-rs/blob/HEAD/capi/README.md#getting-started)).
- [WASM](https://github.com/savannstm/marshal-rs/blob/HEAD/wasm/README.md) ([browser and Node.js examples](https://github.com/savannstm/marshal-rs/blob/HEAD/wasm/README.md#getting-started)).

## Installation

Requires Rust 1.85 or newer.

```bash
cargo add marshal-rs
```

## Usage

### Read a Ruby array

Loaded values live in a flat `Arena` of 16-byte `Copy` nodes addressed by `u32` handles.

`load` returns an `Arena<'a>` that borrows strings, bignum digits and mantissa bytes from the input buffer (`Cow<'a, [u8]>`), copying only what must outlive it. Call `.into_owned()` to detach it.
