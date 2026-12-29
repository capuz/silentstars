---
repo: "toyoshim/jvsio"
name: "jvsio"
description: "C library to handle JVS - JAMMA Video Standard - Bus v3"
readmeQualityOk: true
url: "https://github.com/toyoshim/jvsio"
language: "Makefile"
languages: ["Makefile"]
languagePcts: [100]
stars: 24
forks: 4
openIssues: 1
closedIssues: 2
watchers: 6
contributors: 2
recentReleases: 0
createdAt: "2018-09-07T12:36:32Z"
lastCommitAt: "2026-12-29T17:08:29Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 93
undervaluedScore: 30
maintainers: ["toyoshim"]
openGraphImageUrl: "https://opengraph.githubassets.com/399b82102abd68a201fcce6dd66676c7f43aaded0030bd70118ceeb837b968b6/toyoshim/jvsio"
---

# JVSIO

JVS (JAMMA Video Standard) Bus v3 and JVS Dash protocol library written in [Aun](https://github.com/toyoshim-i/aun).

> **Note (Legacy versions)**:
> - The previous C / SDCC implementation is preserved on the [`c`](https://github.com/toyoshim/jvsio/tree/c) branch.
> - The original C++ / Arduino implementation is preserved on the [`legacy`](https://github.com/toyoshim/jvsio/tree/legacy) branch.

## About Aun

[Aun](https://github.com/toyoshim-i/aun) is a systems programming language and whole-program optimizing toolchain designed for 8-bit microcontrollers and retro CPUs (such as MCS-51 / CH559 and Z80). Key features used in `jvsio` include:

- **8-bit-first type system**: explicit integer widths (`u8`, `u16`, `u32`, `bool`) with no implicit promotion and explicit wrapping arithmetic (`+%`, `-%`, `*%`).
- **Static memory layout (*Uchiguri*)**: whole-program static RAM frame allocation without runtime stack frames, avoiding C `--stack-auto` / `--model-large` overhead.
- **Integrated host unit testing (`aun test`)**: full Node and Host protocol test suites run directly on the Aun host interpreter without external test frameworks.
