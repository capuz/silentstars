---
repo: "ZedPL/zedc"
name: "zedc"
description: "A reactive dataflow programming language for the AI era, with automatic parallelization and very high standards of static verification"
readmeQualityOk: true
url: "https://github.com/ZedPL/zedc"
language: "Rust"
languages: ["Rust", "Lean"]
languagePcts: [68, 26]
stars: 363
forks: 13
openIssues: 1
closedIssues: 13
watchers: 9
contributors: 4
recentReleases: 1
createdAt: "2026-10-25T11:56:41Z"
lastCommitAt: "2026-12-27T18:23:41Z"
lastReleaseAt: "2026-12-23T23:58:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 26
maintainers: ["lukehutch"]
openGraphImageUrl: "https://opengraph.githubassets.com/44e66a74af1b47dac431d97cdf144db96fcbb88a89d6821e6af3819490123ed7/ZedPL/zedc"
---

---

# Zed Compiler & Runtime

**Zed** is a general-purpose dataflow programming language built on a single foundational premise: **removing the ability to read the "current" value of a mutable place turns every program's source text into an explicit, acyclic value-dependency directed acyclic graph (DAG)**.

From that single premise follow automatic multicore and GPU parallelization, zero data races, exact pause-free Perceus reference counting with `RC == 1` in-place reuse and zero-RAM register streaming, bit-identical deterministic parallel reductions (`1-core == N-core`), set-theoretic failure-as-data typing (`T | #atom` with single-`else` multi-arm recovery), compile-time partial-evaluation staging (`mix`, specializing interpreters into compilers via Futamura projections), and spreadsheet-style reactive incrementality.
