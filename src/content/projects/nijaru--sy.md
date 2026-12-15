---
repo: "nijaru/sy"
name: "sy"
description: "File synchronization in Rust with delta transfer and SSH; rewrite in progress."
readmeQualityOk: true
url: "https://github.com/nijaru/sy"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 42
forks: 7
openIssues: 2
closedIssues: 7
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-10-02T00:20:42Z"
lastCommitAt: "2026-12-15T09:48:52Z"
lastReleaseAt: "2025-10-28T20:34:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 54
maintainers: ["nijaru"]
openGraphImageUrl: "https://opengraph.githubassets.com/9536c94ef257175754ec9787fb9e742e5c4670311446a030c68f985bfc0c8c48/nijaru/sy"
---

# sy

Fast one-way file synchronization in Rust with a small, opinionated rsync-style
CLI and a private remote protocol.

> **Warning**
>
> **Rewrite branch, unreleased.** This checkout is
> `rewrite/clean-slate`, a from-zero replacement of the 0.6.x engine. It has
> no CLI or wire compatibility with released `sy` builds or `main`, and `sy`
> over SSH requires the same build on both ends. No release is cut from this
> branch; use disposable copies until it ships.

## Build

Linux and macOS only, with stable Rust (edition 2021). Remote sync also needs
`ssh` and a matching `sy` on the remote host's `PATH`.

```bash
cargo build --locked --release
./target/release/sy --help
```

So far the branch is local-build only: `cargo install sy --locked` still
installs the old engine from crates.io.
