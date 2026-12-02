---
repo: "lhaig/intent"
name: "intent"
description: "Intent: exploring contract-based language design for AI-generated code"
readmeQualityOk: true
url: "https://github.com/lhaig/intent"
language: "Go"
languages: ["Go"]
languagePcts: [93]
stars: 8
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-13T11:34:28Z"
lastCommitAt: "2026-11-26T23:33:45Z"
lastReleaseAt: "2026-07-16T19:14:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 57
undervaluedScore: 16
maintainers: ["lhaig"]
openGraphImageUrl: "https://opengraph.githubassets.com/84a27f99ae1e0906acebe2297ebff27db2186e3e44656f0da8413a1bdf2d507d/lhaig/intent"
---

# Intent Programming Language

Intent is a programming language designed for AI code assistants to write, that compiles to **multiple targets** for humans to use. The toolchain is built in Go and produces native binaries (via Rust), JavaScript, and WebAssembly from a single source file.

The language prioritizes **explicit contracts**, **declared intent**, and **verifiable correctness** over brevity. Every function carries preconditions and postconditions, every entity carries invariants, and intent blocks link natural-language goals to formal verification points. Programs can be tested in Intent itself (`test "..." { ... }` blocks) and edited in VS Code with full LSP support — diagnostics, hover, go-to-definition, completion, formatting, signature help, semantic-token highlighting, and Z3 verification status.

**The toolchain self-hosts.** The formatter, linter, checker, and compiler are each written in Intent. The `stage1 → stage2 → stage3` gates check that the Intent compiler reproduces all four tools byte-for-byte on each bootstrap target. See [Milestone 9 in the roadmap](https://github.com/lhaig/intent/blob/HEAD/docs/ROADMAP.md).
