---
repo: "messense/cargo-portable"
name: "cargo-portable"
description: "Cross-compile Rust (and C/C++) to glibc, musl, macOS, Windows, BSD, and WASI using only rustup and rust-lld."
readmeQualityOk: true
url: "https://github.com/messense/cargo-portable"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["cargo", "cross-compile", "glibc", "manylinux", "rust"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-13T08:49:36Z"
lastCommitAt: "2026-12-17T05:29:57Z"
lastReleaseAt: "2026-12-15T23:37:23Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 54
maintainers: ["ampagent", "messense"]
openGraphImageUrl: "https://opengraph.githubassets.com/f2a00b45591da8273addc5cf8d96cb515b6e50cb7d3db6b08e600bd933578b44/messense/cargo-portable"
---

# cargo-portable

Cross-compile Rust projects to Linux (any glibc version from 2.17 or musl), macOS, Windows, FreeBSD, NetBSD, and WASI using only the rustup toolchain. Pure Rust builds need nothing besides `rustup`. GitHub releases include Clang for [C and C++ dependencies](https://github.com/messense/cargo-portable/blob/HEAD/docs/guides/c-and-cpp.md) except on musl hosts, where you can use system Clang or Zig. No Docker, `gcc`, or cross-compiler sysroot is required.

```sh
rustup target add aarch64-unknown-linux-gnu
cargo portable build --release --target aarch64-unknown-linux-gnu.2.17
```
