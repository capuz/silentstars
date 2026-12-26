---
repo: "ZedPL/zedc"
name: "zedc"
description: "A reactive dataflow programming language for the AI era, with automatic parallelization and very high standards of static verification"
readmeQualityOk: true
url: "https://github.com/ZedPL/zedc"
language: "Rust"
languages: ["Rust", "Lean"]
languagePcts: [67, 27]
stars: 362
forks: 12
openIssues: 1
closedIssues: 12
watchers: 9
contributors: 4
recentReleases: 1
createdAt: "2026-10-25T11:56:41Z"
lastCommitAt: "2026-12-26T20:49:48Z"
lastReleaseAt: "2026-12-23T23:58:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 26
maintainers: ["lukehutch"]
openGraphImageUrl: "https://opengraph.githubassets.com/33b286043156a5405536952b2d11a2fa298aa9205384e1c1e1b43536043f3987/ZedPL/zedc"
---

---

# Zed Compiler & Runtime

**Zed** is a general-purpose dataflow programming language built on a single foundational premise: **removing the ability to read the "current" value of a mutable place turns every program's source text into an explicit, acyclic value-dependency directed acyclic graph (DAG)**.

From that single premise follow automatic multicore and GPU parallelization, zero data races, exact pause-free Perceus reference counting with `RC == 1` in-place reuse and zero-RAM register streaming, bit-identical deterministic parallel reductions (`1-core == N-core`), set-theoretic failure-as-data typing (`T | #atom` with single-`else` multi-arm recovery), compile-time partial-evaluation staging (`mix`, specializing interpreters into compilers via Futamura projections), and spreadsheet-style reactive incrementality.
