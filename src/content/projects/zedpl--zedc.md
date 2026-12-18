---
repo: "ZedPL/zedc"
name: "zedc"
description: "A reactive dataflow programming language for the AI era, with automatic parallelization and very high standards of static verification"
readmeQualityOk: true
url: "https://github.com/ZedPL/zedc"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 317
forks: 12
openIssues: 0
closedIssues: 5
watchers: 9
contributors: 2
recentReleases: 0
createdAt: "2026-10-25T11:56:41Z"
lastCommitAt: "2026-12-18T05:40:10Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 26
maintainers: ["lukehutch"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ca9731cb5b7c4656e7f54723333698a4700771324771123b7abbd31e39895e4/ZedPL/zedc"
---

---

# Zed Compiler & Runtime (`v0.0.1`)

**Zed** is a general-purpose dataflow programming language built on category theory and a single foundational premise: **removing the ability to read the "current" value of a mutable place turns every program's source text into an explicit, acyclic value-dependency DAG**.

From that single premise follow automatic multicore and GPU parallelization, zero data races, exact pause-free Perceus reference counting with `RC == 1` in-place reuse and zero-RAM register streaming, bit-identical deterministic parallel reductions (`1-core == N-core`), set-theoretic failure-as-data typing (`T | #atom` with single-`else` multi-arm recovery), universal partial-evaluation staging (`mix` & Futamura projections), and DBSP reactive incrementality over a 7-generator core (`fam`, `reindex`, `discard`, `fold`, `fix`, `gen`, `port`).
