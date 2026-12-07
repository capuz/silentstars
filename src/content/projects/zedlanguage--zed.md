---
repo: "zedlanguage/zed"
name: "zed"
description: "A reactive dataflow programming language for the AI era, with automatic parallelization and very high standards of static verification"
readmeQualityOk: true
url: "https://github.com/zedlanguage/zed"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 272
forks: 11
openIssues: 1
closedIssues: 1
watchers: 8
contributors: 2
recentReleases: 0
createdAt: "2026-10-25T11:56:41Z"
lastCommitAt: "2026-12-07T10:33:14Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 23
maintainers: ["lukehutch"]
openGraphImageUrl: "https://opengraph.githubassets.com/2caaa51a2f71b5d555029e7af5909e7eebaf7edc8d9293fdf8738e452eeaa168/zedlanguage/zed"
---

# Zed Compiler & Runtime

**Zed** is a dataflow programming language built on top of category theroy, with a single core premise:
removing the ability to read the "current" value of a mutable place turns every
program's source text into an explicit, acyclic value-dependency DAG. From that
single premise follow automatic multicore/GPU parallelization, zero data races,
exact pause-free reference counting with in-place reuse, bit-identical
deterministic parallel reductions, set-theoretic failure-as-data typing,
partial-evaluation staging, and reactive incrementality over a 7-generator core
(`fam`, `reindex`, `discard`, `fold`, `fix`, `gen`, `port`).

# The purpose of Zed:

Zed provides a compiler, standard library, and a tiny task-scheduling runtime environment that allows you to easly import, export, query, analyze, and transform structured and semi-structured data, across local files, network file systems, and cloud object stores.

See the [motivations and design philosophy behind Zed](https://github.com/zedlanguage/zed/wiki/Motivations-and-Design-Philosophy-Behind-Zed).
