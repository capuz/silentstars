---
repo: "libtmux/libtmux-rs"
name: "libtmux-rs"
description: "Rust: a typed, async tmux client library. Prerelease; the API changes between releases."
readmeQualityOk: true
url: "https://github.com/libtmux/libtmux-rs"
homepage: "https://libtmux.org/rs/"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["cargo", "rs", "rust", "libtmux", "mcp", "model-context-protocol", "tmux", "tmux-mcp", "tui", "tmux-rs"]
stars: 5
forks: 2
openIssues: 29
closedIssues: 166
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-15T13:01:51Z"
lastCommitAt: "2026-12-28T12:34:40Z"
lastReleaseAt: "2026-08-16T22:31:25Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 96
undervaluedScore: 64
maintainers: ["tony"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1335091249/b3ff2128-23c7-4f05-83b5-1070ec8637c8"
---

# libtmux for Rust

[CI]: https://github.com/libtmux/libtmux-rs/actions/workflows/ci.yml/badge.svg
[actions]: https://github.com/libtmux/libtmux-rs/actions/workflows/ci.yml
[libtmux]: https://img.shields.io/crates/v/libtmux.svg?label=libtmux
[libtmux-crate]: https://crates.io/crates/libtmux
[tmux-mcp]: https://img.shields.io/crates/v/tmux-mcp.svg?label=tmux-mcp
[mcp-crate]: https://crates.io/crates/tmux-mcp
[MSRV]: https://img.shields.io/badge/rustc-1.85+-lightgray.svg
[rust-1.85]: https://blog.rust-lang.org/2025/02/20/Rust-1.85.0/
[License]: https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue.svg
[license]: https://github.com/libtmux/libtmux-rs/blob/master/LICENSE-MIT

Drive tmux from Rust using a native blocking client or Tokio. Both clients
share session, window and pane IDs, creation requests and receipts.

Start with a [blocking script](#quick-start), build a
[Tokio service](https://github.com/libtmux/libtmux-rs/blob/HEAD/crates/libtmux/docs/tokio.md#quick-start), or
[connect an agent](#drive-tmux-from-an-agent).
