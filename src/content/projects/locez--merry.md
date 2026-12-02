---
repo: "locez/merry"
name: "merry"
description: "A lightweight terminal coding agent powered by a unified Rust runtime, with CLI/TUI, Rust, Python, and Swift APIs."
readmeQualityOk: true
url: "https://github.com/locez/merry"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["agent-runtime", "ai-agent", "cli", "coding-agent", "llm", "mcp", "pyo3", "ratatui", "rust", "sandbox"]
stars: 36
forks: 7
openIssues: 0
closedIssues: 22
watchers: 1
contributors: 6
recentReleases: 3
createdAt: "2019-12-24T15:28:49Z"
lastCommitAt: "2026-12-02T09:23:30Z"
lastReleaseAt: "2026-11-30T09:25:27Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 100
undervaluedScore: 65
maintainers: ["locez", "dependabot[bot]", "serephus"]
openGraphImageUrl: "https://opengraph.githubassets.com/2cbdc6e9534a4af5e36207685b71f62d8fd57eb2bf946f85aa35b7431b5fee7c/locez/merry"
---

# Merry

**A lightweight terminal coding agent powered by a unified Rust runtime.**

**English** · [简体中文](https://github.com/locez/merry/blob/HEAD/README.zh-CN.md)

[Features](#features) · [Memory](#memory-footprint) · [Quick Start](#quick-start) · [Headless & CI](#headless--ci-automation) · [Shortcuts](#tui-shortcuts) · [Sandbox](https://github.com/locez/merry/blob/HEAD/SANDBOX.md) · [SDKs](#sdks) · [Config](https://github.com/locez/merry/blob/HEAD/examples/config.toml)

https://github.com/user-attachments/assets/f7272d03-d4b8-4ae4-9ba7-547e3bc726f2

## Why

Honestly, there isn't much of a *why*. I just wanted an agent of my own — it sounded fun, so I built one.

## Features

One Rust runtime owns sessions, tool admission, context compilation, permissions, and lifecycle — serving the terminal UI, headless CLI, Rust crate, and Python SDK from the same core.
