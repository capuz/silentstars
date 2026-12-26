---
repo: "tylerlaprade/go2rust"
name: "go2rust"
description: "The last Go program you'll ever need!"
readmeQualityOk: true
url: "https://github.com/tylerlaprade/go2rust"
language: "Go"
languages: ["Go"]
languagePcts: [89]
stars: 15
forks: 3
openIssues: 116
closedIssues: 221
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-07-22T04:06:05Z"
lastCommitAt: "2026-12-26T23:33:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 93
undervaluedScore: 66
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
# Build the transpiler
go build -o go2rust ./go

# Transpile a Go file
./go2rust input.go > output.rs

# Write the Rust (main.rs, Cargo.toml, vendor/) into another directory
./go2rust --output-dir /tmp/out ./tests/hello_world

# Run tests
./test.sh

# Check that the self-transpiled Rust builds
CARGO_BUILD_JOBS=1 CARGO_INCREMENTAL=0 RUSTFLAGS=-Awarnings ./self_transpile_check.sh --cargo-check

# Behavior gate: build the self-transpiled Rust transpiler and run the fixture
# suite against that generated binary in a copied test workspace.
CARGO_BUILD_JOBS=1 CARGO_INCREMENTAL=0 RUSTFLAGS=-Awarnings ./self_transpile_check.sh --behavior-suite
```
