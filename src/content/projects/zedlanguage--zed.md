---
repo: "zedlanguage/zed"
name: "zed"
description: "A reactive dataflow programming language for the AI era, with automatic parallelization and very high standards of static verification"
readmeQualityOk: true
url: "https://github.com/zedlanguage/zed"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 269
forks: 11
openIssues: 1
closedIssues: 1
watchers: 8
contributors: 2
recentReleases: 0
createdAt: "2026-10-25T11:56:41Z"
lastCommitAt: "2026-12-05T19:38:26Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 23
maintainers: ["lukehutch"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc8e34ea892f11840e1da66d81831f22b1a967f2b9b8f0f4dbcef1e671b81b96/zedlanguage/zed"
---

# Zed Compiler & Runtime

**Zed** is a dataflow programming language built from a single core premise:
removing the ability to read the "current" value of a mutable place turns every
program's source text into an explicit, acyclic value-dependency DAG. From that
single premise follow automatic multicore/GPU parallelization, zero data races,
exact pause-free reference counting with in-place reuse, bit-identical
deterministic parallel reductions, set-theoretic failure-as-data typing,
partial-evaluation staging, and reactive incrementality over a 7-generator core
(`fam`, `reindex`, `discard`, `fold`, `fix`, `gen`, `port`).
