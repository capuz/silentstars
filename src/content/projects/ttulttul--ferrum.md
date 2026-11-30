---
repo: "ttulttul/Ferrum"
name: "Ferrum"
description: "Headless Rust orchestration server for T3 Code"
readmeQualityOk: true
url: "https://github.com/ttulttul/Ferrum"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-19T00:25:31Z"
lastCommitAt: "2026-11-30T19:30:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 47
maintainers: ["ttulttul", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1463485671/a1b9cc2b-623d-4856-bad5-4328f4a66251"
---

# Ferrum

**An unofficial, independent, high-performance Rust implementation of the T3 Code server and relay.**

> **Warning**
>
> **Alpha-quality software under heavy development.** Do **not** use this for anything important. Expect breaking changes, incomplete features, and data loss.

**No affiliation:** Ferrum is an unofficial, independent Rust port of the headless [T3 Code](https://github.com/pingdotgg/t3code) server (`t3 serve`) and standalone relay. This project has **no affiliation with T3 Code or T3 Tools Inc., and is not endorsed by them in any way**. T3 Code is a product of T3 Tools Inc.

---

## Overview

Ferrum reimplements the TypeScript T3 Code environment server and standalone relay in Rust. Compatibility work targets one pinned upstream commit, listed under [Parity status](#parity-status). At that commit the server declares 261 WebSocket RPC methods, 91 typed HTTP operations (including 32 relay operations), and 58 orchestration dispatch command types.

## Quick start

### Build and run from source

Requires the Rust toolchain pinned in [`rust-toolchain.toml`](https://github.com/ttulttul/Ferrum/blob/HEAD/rust-toolchain.toml).
