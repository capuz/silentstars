---
repo: "0xtlt/forge"
name: "forge"
description: "Forge: a Rust-only codegen backend (LLVM replacement) written in Rust, aarch64-apple-darwin first"
readmeQualityOk: true
url: "https://github.com/0xtlt/forge"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 38
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-14T17:57:00Z"
lastCommitAt: "2026-12-05T19:35:15Z"
lastReleaseAt: "2026-12-05T19:38:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 40
maintainers: ["0xtlt"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f4492671f6554e55543cf892431799acfd63b3c905f4ab2f4a3a120cd1dd5fb/0xtlt/forge"
---

Forge is a code generation backend for `rustc`, written in Rust, plus a `forge` CLI that wraps Cargo. Your `Cargo.toml`, `Cargo.lock` and workspaces stay as they are. `forge build --release` runs the real Cargo, compiles your code with Forge instead of LLVM, and shares every compiled crate through a content-addressed store in `~/.forge/store`.

## Install

Prebuilt for macOS on Apple Silicon and Linux (glibc) on x86-64 and arm64:

```sh
curl -fsSL https://raw.githubusercontent.com/0xtlt/forge/main/install.sh | sh
```

The script downloads the release archive and `SHA256SUMS.txt`, checks the archive's SHA-256 (it stops on a mismatch), unpacks `forge` and the backend into `~/.forge`, installs the pinned nightly with rustup, runs `forge setup`, and prints the `PATH` line to add.

```sh
curl -fsSL https://raw.githubusercontent.com/0xtlt/forge/main/install.sh | sh -s -- --version v0.1.0   # a pinned release
curl -fsSL https://raw.githubusercontent.com/0xtlt/forge/main/install.sh | sh -s -- --nightly          # built from main every day
```

`FORGE_VERSION` (`v0.1.0`, `latest`, `nightly`), `FORGE_HOME` (default `~/.forge`) and `FORGE_REPO` do the same from the environment. Later:
