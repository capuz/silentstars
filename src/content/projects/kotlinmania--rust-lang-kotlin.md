---
repo: "KotlinMania/rust-lang-kotlin"
name: "rust-lang-kotlin"
description: "Kotlin Multiplatform port of Rust core, alloc, and std"
readmeQualityOk: true
url: "https://github.com/KotlinMania/rust-lang-kotlin"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [92]
topics: ["kotlin", "kotlin-multiplatform", "port", "rust"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-14T08:41:17Z"
lastCommitAt: "2026-12-19T09:28:10Z"
lastReleaseAt: "2026-12-11T10:59:01Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 50
maintainers: ["sydneyrenee"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d14aede46226e64247969d549ed830b7822aca9038395bb0a4781f1ad81fdb4/KotlinMania/rust-lang-kotlin"
---

# rust-lang-kotlin

A Kotlin Multiplatform source port of the Rust standard library family from
[`rust-lang/rust`](https://github.com/rust-lang/rust): `core`, `alloc`, `std`, and the
support crates they are built on (`compiler_builtins`, `libm`, `core_arch`, `std_detect`,
`backtrace`, `unwind`, `panic_abort`, `panic_unwind`).

It is the foundation layer for the KotlinMania Rust ports. A ported crate that needs
`Vec`, `Option`, `Result`, `Layout`, raw pointers, or atomics imports them from here
instead of re-inventing them.

**Original project:** all design credit and algorithmic intent belong to the Rust project
contributors. This repository is a translation of their work into Kotlin, with no
JVM-only or third-party Java dependencies in common code.

---
