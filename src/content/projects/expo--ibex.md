---
repo: "expo/ibex"
name: "ibex"
description: "JIT-less TypeScript VM where Rust and TypeScript share data directly. Fast. Petite. CapSec."
readmeQualityOk: true
url: "https://github.com/expo/ibex"
homepage: "https://ibex.expo.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["capsec", "embedded", "javascript", "js", "rust", "ts", "typescript", "vm"]
stars: 154
forks: 7
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 32
recentReleases: 2
createdAt: "2026-12-02T08:13:48Z"
lastCommitAt: "2026-12-17T10:18:58Z"
lastReleaseAt: "2026-12-11T12:00:48Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 31
maintainers: ["ccheever", "kmagiera"]
openGraphImageUrl: "https://opengraph.githubassets.com/bcd086704e156c7ea4f7d0c950f52e0951dee27f2ca97f6dccaabcd217559f97/expo/ibex"
---

# Ibex

**Ibex is a TypeScript VM with a JIT-free default build where Rust and TypeScript share data directly.** It's very fast, very petite, and made to pair with Rust in your projects.

🌐 **[ibex.expo.dev](https://ibex.expo.dev/)**

## Why Ibex?

As an example, two popular coding harnesses are made in different ways: **Codex** is all Rust; **Claude Code** is all TypeScript. Claude uses Bun AOT to be pretty fast and efficient, but the Bun runtime is pretty big and it's not as fast or memory-efficient as equivalent Rust. The Codex CLI is all Rust, but has fewer nifty UI touches — iterating on gigantic Rust projects can be a slow nightmare.

Ibex is a way to get the best of both worlds. You write the hot parts of your app in Rust and the parts you want to iterate quickly on in TypeScript.

## The Compilation Ladder

Ibex gives you a whole ladder of ways to go from most dynamic to most compiled:

### 1. The Ibex Interpreter

Run TS/JS directly or compile to compact `.ibc` bytecode. It starts instantly, can be updated dynamically (e.g., OTA in an iOS app), and it's fast.
