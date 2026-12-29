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
stars: 33
forks: 6
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-11T05:42:17Z"
lastCommitAt: "2026-12-29T05:34:43Z"
lastReleaseAt: "2026-12-27T14:08:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 48
maintainers: ["kylezh"]
openGraphImageUrl: "https://opengraph.githubassets.com/be34a54aa91d4fb8de476a2d35da1a24474ca8f036f9ff219e3083c615cbe1e7/tlaplus-x/tlx"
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
