---
repo: "toyoshim/chlib"
name: "chlib"
description: "core library for CH559"
readmeQualityOk: true
url: "https://github.com/toyoshim/chlib"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 14
forks: 8
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2021-05-29T11:04:13Z"
lastCommitAt: "2026-12-29T17:08:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 80
undervaluedScore: 59
maintainers: ["toyoshim"]
openGraphImageUrl: "https://opengraph.githubassets.com/eabba8a26e64ef321768d48d3f9ea3998c3fe3b51dd0076e212e6dd7b2ac1f9e/toyoshim/chlib"
---

# chlib

CH559 Peripheral Library written in [Aun](https://github.com/toyoshim-i/aun).

> **Note (Legacy C version)**: The previous C / SDCC implementation is preserved on the [`legacy`](https://github.com/toyoshim/chlib/tree/legacy) branch.

## About Aun

[Aun](https://github.com/toyoshim-i/aun) is a systems programming language and whole-program optimizing toolchain designed for 8-bit microcontrollers and retro CPUs (such as MCS-51 / CH559 and Z80). Key features used in `chlib` include:

- **8-bit-first type system**: explicit integer widths (`u8`, `u16`, `u32`, `bool`) with no implicit promotion, ranged types (`T in a..=b`), and bit-packed `#[bits]` structs.
- **First-class state machines**: built-in `machine` / `state` / `transitions` with compile-time transition checking and state-scoped payloads.
- **Static memory layout (*Uchiguri*)**: explicit Harvard memory spaces (`Data`, `XData`, `Sfr`, `Sbit`, `Code`), whole-program static RAM overlay allocation without stack frames, and compile-time stack-depth verification.
- **ISR safety & integrated testing**: `#[interrupt]` / `#[owned_by(...)]` / lock-free `Queue<T, N>` contracts, plus a built-in host IR interpreter (`aun test`).
