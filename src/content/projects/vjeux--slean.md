---
repo: "vjeux/slean"
name: "slean"
description: "A faster, drop-in Lean 4 toolchain across every version — it just works."
readmeQualityOk: true
url: "https://github.com/vjeux/slean"
homepage: "https://vjeux.github.io/slean/"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["compiler", "formal-verification", "lean4", "rust", "theorem-proving"]
stars: 193
forks: 9
openIssues: 3
closedIssues: 60
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-08T06:51:51Z"
lastCommitAt: "2026-12-30T10:50:13Z"
lastReleaseAt: "2026-12-29T03:42:16Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 35
maintainers: ["vjeux"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e6520a591f58d8cb31d5c4071ba0a0b809f8cc7b4cc8ee0ca938521fe6afe05/vjeux/slean"
discussionCount: 0
---

# slean

**A faster, drop-in [Lean 4](https://github.com/leanprover/lean4) toolchain across every version — it just works.**

**Website:** [vjeux.github.io/slean](https://vjeux.github.io/slean/)

> **$100 Soundness Bug Bounty ($2,000 pool):** Find a standalone Lean file where the latest `slean` release lets you prove `False` (or hides a cheat axiom) when official Lean 4 rejects it — get **$100** per distinct root cause (up to 20 bugs). See **[BOUNTY.md](https://github.com/vjeux/slean/blob/HEAD/BOUNTY.md)** for the rules.

A pure-Rust drop-in replacement for `lean`, `lake`, `leanc`, `leanchecker`, `leanexport`, `leanir`, and `repl` across Lean `v4.33.1`, `v4.34.1`, `v4.35.0`, `v4.36.0`, `v4.37.0`, and `v4.37.1`.

Every compiler subsystem — parser, environment, elaborator, type-class search, `simp`, `grind`, `bv_decide`, LCNF/IR compiler, bytecode interpreter, Cranelift JIT/AOT, Lake, language server, REPL, and kernel — is implemented in Rust inside a single multi-call binary, built with zero stock-Lean bootstrap.
