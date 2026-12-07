---
repo: "0xtlt/forge"
name: "forge"
description: "Forge: a Rust-only codegen backend (LLVM replacement) written in Rust, aarch64-apple-darwin first"
readmeQualityOk: true
url: "https://github.com/0xtlt/forge"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 303
forks: 22
openIssues: 22
closedIssues: 25
watchers: 0
contributors: 11
recentReleases: 8
createdAt: "2026-11-14T17:57:00Z"
lastCommitAt: "2026-12-07T11:54:11Z"
lastReleaseAt: "2026-12-07T08:49:41Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 87
undervaluedScore: 27
maintainers: ["0xtlt", "MedicV2", "Felix2180"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ef897af76c0bf2265a7e39975c2241bc112f49234fe0f5e002592e70031b02a/0xtlt/forge"
---

Forge is a code generation backend for `rustc`, written in Rust, plus a `forge` CLI that wraps Cargo. Your `Cargo.toml`, `Cargo.lock` and workspaces stay as they are. `forge build --release` runs the real Cargo, compiles your code with Forge instead of LLVM, and shares every compiled crate through a content-addressed store in `~/.forge/store`.

## Install

Prebuilt for macOS on Apple Silicon and Linux (glibc) on x86-64 and arm64:

```sh
curl -fsSL https://raw.githubusercontent.com/0xtlt/forge/main/install.sh | sh
```

The script downloads the release archive and `SHA256SUMS.txt`, checks the archive's SHA-256 (it stops on a mismatch), unpacks `forge` and the prebuilt backends (`1.100.1` and `1.99.1` stable, plus `nightly-2026-11-13`) into `~/.forge`, installs Rust `1.100.1` with rustup, runs `forge setup`, and prints the `PATH` line to add.

```sh
curl -fsSL https://raw.githubusercontent.com/0xtlt/forge/main/install.sh | sh -s -- --version v0.1.0   # a pinned release
curl -fsSL https://raw.githubusercontent.com/0xtlt/forge/main/install.sh | sh -s -- --nightly          # built from main every day
```
