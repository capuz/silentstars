---
repo: "vjeux/slean"
name: "slean"
description: "A faster, drop-in Lean 4 toolchain across every version — it just works."
readmeQualityOk: true
url: "https://github.com/vjeux/slean"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["compiler", "formal-verification", "lean4", "rust", "theorem-proving"]
stars: 174
forks: 5
openIssues: 3
closedIssues: 48
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-08T06:51:51Z"
lastCommitAt: "2026-12-24T11:36:35Z"
lastReleaseAt: "2026-12-19T03:54:31Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 33
maintainers: ["vjeux"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e1bc83079d114ac4cacd175f86957161a7719cd5d2f1dc70e1d66e611d2d416/vjeux/slean"
discussionCount: 0
---

# slean

**A faster, drop-in [Lean 4](https://github.com/leanprover/lean4) toolchain across every version — it just works.**

> **$100 Soundness Bug Bounty ($2,000 pool):** Find a standalone Lean file where the latest `slean` release lets you prove `False` (or hides a cheat axiom) when official Lean 4 rejects it — get **$100** per distinct root cause (up to 20 bugs). See **[BOUNTY.md](https://github.com/vjeux/slean/blob/HEAD/BOUNTY.md)** for the rules.

A pure-Rust drop-in replacement for `lean`, `lake`, `leanc`, `leanchecker`, `leanexport`, `leanir`, and `repl` across Lean `v4.33.1`, `v4.34.1`, `v4.35.0`, `v4.36.0`, and `v4.37.0`.

Every compiler subsystem — parser, environment, elaborator, type-class search, `simp`, `grind`, `bv_decide`, LCNF/IR compiler, bytecode interpreter, Cranelift JIT/AOT, Lake, language server, REPL, and kernel — is implemented in Rust inside a single multi-call binary, built with zero stock-Lean bootstrap.
