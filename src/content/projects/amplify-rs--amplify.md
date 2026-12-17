---
repo: "amplify-rs/amplify"
name: "amplify"
description: "Amplifying Rust language capabilities: multiple generic trait implementations, type wrappers, bit-precise numerics, derive macros"
readmeQualityOk: true
url: "https://github.com/amplify-rs/amplify"
homepage: "https://crates.io/crates/amplify"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["rust", "generics", "no-std"]
stars: 57
forks: 9
openIssues: 5
closedIssues: 75
watchers: 8
contributors: 11
recentReleases: 0
createdAt: "2020-06-13T00:29:11Z"
lastCommitAt: "2026-12-17T11:22:57Z"
lastReleaseAt: "2020-12-06T20:22:30Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 38
maintainers: ["dr-orlovsky"]
openGraphImageUrl: "https://opengraph.githubassets.com/569280f4878c23e29d7861329b0a2047fe84511f6748a22ff08311a6e502e7ba/amplify-rs/amplify"
discussionCount: 3
---

# `amplify`

**One dependency for the Rust Amplify family.**

`amplify` is the facade and shared utility crate for the Rust Amplify family. It
re-exports the family crates and keeps a small set of wrappers, derive targets,
macros, and utilities used across them. It is not a zero-dependency crate: the
facade depends on `collections-traits`, `amplify_num`, `amplify_io`, `confined`,
and `confined_io`.

- Rust edition: 2021
- Minimum supported Rust version: 1.100
- `no_std` is supported with `--no-default-features`; `alloc` and `std` are
  independently selectable features.
