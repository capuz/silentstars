---
repo: "tlaplus-x/tlx"
name: "tlx"
description: "Native-code model checking for TLA+, written in Rust."
readmeQualityOk: true
url: "https://github.com/tlaplus-x/tlx"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["formal-methods", "formal-verification", "model-checking", "rust", "tla-plus", "tlaplus"]
stars: 35
forks: 6
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-11T05:42:17Z"
lastCommitAt: "2026-12-29T15:44:07Z"
lastReleaseAt: "2026-12-27T14:08:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 47
maintainers: ["kylezh", "gi11es"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ac6db7c1e679db8f5fa2da9d9a92ee87e4b9efaab28cfc6bd9636e6115a68ca/tlaplus-x/tlx"
---

# tlx

**Native-code model checking for TLA+, written in Rust.**

tlx reads TLA+ specifications (`.tla`) and TLC configuration files (`.cfg`), explores their
reachable states, and checks safety and liveness properties. It compiles models to native code
(using an interpreter for expressions or actions it cannot compile) and supports
Lean-certified [state reductions](#state-reduction-and-lean-certificates) — automatic symmetry over
interchangeable model values, opaque strings, and position-typed `Int` scalarsets (including
constant-hypergraph subgroups), Class-A state projections and tau-confluence in default mode, plus
the full projection suite under `-optimize` — for safety checking. Java is not needed to run it.

Core design and architecture:
