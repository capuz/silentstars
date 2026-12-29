---
repo: "tylerlaprade/go2rust"
name: "go2rust"
description: "The last Go program you'll ever need!"
readmeQualityOk: true
url: "https://github.com/tylerlaprade/go2rust"
language: "Go"
languages: ["Go"]
languagePcts: [88]
stars: 15
forks: 3
openIssues: 87
closedIssues: 328
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-07-22T04:06:05Z"
lastCommitAt: "2026-12-29T15:50:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 68
maintainers: ["tylerlaprade"]
openGraphImageUrl: "https://opengraph.githubassets.com/ccaae57059d9cbdcecfe0e9ce22cefd84fd7f1eca4724706359f9c22181b62d7/tylerlaprade/go2rust"
fundingLinks: ["GITHUB:https://github.com/tylerlaprade"]
---

# Go2Rust [](https://github.com/tylerlaprade/go2rust/actions/workflows/ci.yml)

The last Go program you'll ever need!

A conservative Go-to-Rust transpiler that prioritizes correctness over performance.

Translated programs must build and run on every [supported target](#supported-targets).

## Usage

```bash
# Install the garbage collector that translated programs use
brew install bdw-gc pkgconf              # macOS
sudo apt install libgc-dev pkg-config    # Debian and Ubuntu

# Build the transpiler
go build -o go2rust ./cmd/go2rust

# Transpile the Go package in a folder and everything it uses, and run it
./go2rust ./tests/hello_world /tmp/hello
(cd /tmp/hello && cargo run)
```

On Windows, follow [these steps](#trying-the-translator-on-windows) instead.

Name the folder of a `go.mod` to transpile every package of that module into one Cargo workspace:

```bash
./go2rust ~/my-module /tmp/my-module-in-rust
```
