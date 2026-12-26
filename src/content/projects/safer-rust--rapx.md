---
repo: "safer-rust/RAPx"
name: "RAPx"
description: "A static analysis tool for Rust programs. The guardrail for AI-generated Rust code."
readmeQualityOk: true
url: "https://github.com/safer-rust/RAPx"
homepage: "https://safer-rust.github.io/RAPx"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 241
forks: 38
openIssues: 5
closedIssues: 107
watchers: 4
contributors: 21
recentReleases: 0
createdAt: "2023-10-04T09:20:41Z"
lastCommitAt: "2026-12-26T12:00:54Z"
lastReleaseAt: "2026-09-15T02:11:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 42
maintainers: ["hxuhack", "yuekaicn", "krokodeyu"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba0a02e2fb466b6ab06bff6baddae184f4f5bf1f02a51e33184725b3455db242/safer-rust/RAPx"
discussionCount: 0
---

# <img src="https://raw.githubusercontent.com/safer-rust/RAPx/main/logo.png" width="50%">
RAPx (Rust Agentic Programming eXtensions) is a framework that empowers coding agents with Rust-specific program analysis, safety verification, and automated code reasoning capabilities.

## Features

## Usage

Run RAPx from a Cargo project while developing or reviewing agent-written Rust code.

**Interactive mode**

Run `cargo rapx` in a terminal to choose what to analyze and view results in the interactive dashboard.

**Command-line mode**

Run `cargo rapx <command> --help` for options. Arguments after `--` go to
`cargo check`.
