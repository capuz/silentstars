---
repo: "adpena/molt"
name: "molt"
description: "High-performance Python subset compiler for native binaries and WASM."
readmeQualityOk: true
url: "https://github.com/adpena/molt"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [53, 44]
topics: ["compiler", "programming-languages", "python", "rust", "wasm"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-02T10:23:03Z"
lastCommitAt: "2026-12-02T09:08:03Z"
lastReleaseAt: "2026-01-22T17:23:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 60
maintainers: ["adpena"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f2bdfdfa4eb8427b9dbf4e34035b0ddc7666518560ada0dd66cf3fda228e911/adpena/molt"
---

# Molt

Molt is an optimizing Python-to-native and WebAssembly compiler with a Rust-owned
runtime and explicit compatibility boundaries.

Molt is under active development, not a drop-in replacement for CPython. Its Python
contract limits excessive dynamism to preserve efficient compilation and standalone
execution. Verification records which configurations have passed conformance;
incomplete implementation does not narrow that contract. Language,
stdlib, third-party package support, and native/WASM parity remain incomplete;
see [current status](https://github.com/adpena/molt/blob/HEAD/docs/spec/STATUS.md) before choosing a workload.
