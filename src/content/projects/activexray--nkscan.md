---
repo: "activexray/nkscan"
name: "nkscan"
description: "Cross-platform, performant driver and CLI for every Nikon (coolscan) film scanner"
readmeQualityOk: true
url: "https://github.com/activexray/nkscan"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["coolscan", "drivers", "nikon", "photography", "rust", "scanner", "reverse-enginnering"]
stars: 77
forks: 16
openIssues: 8
closedIssues: 56
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2026-07-19T00:01:50Z"
lastCommitAt: "2026-12-26T20:35:48Z"
lastReleaseAt: "2026-08-14T18:52:55Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 93
undervaluedScore: 34
maintainers: ["activexray", "drfruct"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fb1fe10749aa8a2aedd064143d5aff24956bfc6f56d88e0e75f483d4963c289/activexray/nkscan"
fundingLinks: ["GITHUB:https://github.com/activexray"]
---

# nkscan

A cross-platform and performant driver for Nikon (Coolscan) film scanners.

## Installation

There is no installer, just grab a binary for your system from the [releases](https://github.com/activexray/nkscan/releases/latest).

The MacOS binaries are not signed, so Gatekeeper will trigger and will prevent it from running.
Clear that with `xattr -d com.apple.quarantine nkscan-aarch64-apple-darwin`, or build from source instead.

### Building from Source

If you have a rust toolchain installed, you can install straight from crates.io via

```bash
cargo install nkscan --features cli --locked
```

which will put `nkscan` on your path.

Otherwise, clone the repo and `cargo build --release --features cli`.

If you have nix installed, you can build with `nix build`.
We have the package defined in the flake, so you can add this to your personal config, if you wish.

### Python

To use the library from Python, install it with `pip install nkscan`.
Refer to [PYTHON.md](https://github.com/activexray/nkscan/blob/HEAD/PYTHON.md) for the API and examples.
