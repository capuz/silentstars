---
repo: "atgreen/evergreen"
name: "evergreen"
description: "Evergreen Common Lisp"
readmeQualityOk: true
url: "https://github.com/atgreen/evergreen"
language: "Common Lisp"
languages: ["Common Lisp", "Rust"]
languagePcts: [62, 23]
stars: 72
forks: 4
openIssues: 10
closedIssues: 104
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-09-30T23:49:55Z"
lastCommitAt: "2026-12-15T09:52:38Z"
lastReleaseAt: "2026-10-14T15:10:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 39
maintainers: ["atgreen"]
openGraphImageUrl: "https://opengraph.githubassets.com/e79ebc83b9a515aa3b83d13b84abdc2651ee782b68b2dc90b239acfbed6bb7bc/atgreen/evergreen"
---

# Evergreen Common Lisp (EGCL)

**Evergreen Common Lisp** is an experimental native Common Lisp implementation
with a compiler written in Lisp and a runtime written in Rust. On x86-64 Linux,
EGCL can rebuild its own T1 compiler. One executable includes the compiler,
REPL, ASDF and UIOP.

The `main` branch now develops EGCL 0.1.0. The previous implementation
is preserved on [`legacy`](https://github.com/atgreen/evergreen/tree/legacy).
For the last published release of that implementation, see
[Evergreen 0.0.11](https://github.com/atgreen/evergreen/releases/tag/v0.0.11).
The [`egcl` branch](https://github.com/atgreen/evergreen/tree/egcl)
contains the development history leading up to the transition.

Both compiler tiers generate native code and use the same calling convention.
A call between tiers needs no bytecode interpreter.

> **Warning**
>
> EGCL is under development. ANSI Common Lisp coverage is incomplete, existing
> libraries may need changes, and performance varies by workload. Use trusted
> source, images and FASLs. See [Authorship & governance](#authorship--governance)
> for how the project uses AI.
