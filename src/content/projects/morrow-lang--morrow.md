---
repo: "morrow-lang/morrow"
name: "morrow"
description: "A tiny, statically typed, deterministic, sandboxed language with compile-time capability contracts, 280 KiB zero-dep VM, exact fuel profiler, and bindings for 17 host languages."
readmeQualityOk: true
url: "https://github.com/morrow-lang/morrow"
homepage: "https://morrow-lang.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [71]
topics: ["bytecode", "c-ffi", "configuration-language", "deterministic", "embeddable", "go", "lsp", "no-std", "programming-language", "python"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T22:56:59Z"
lastCommitAt: "2026-12-14T09:36:41Z"
lastReleaseAt: "2026-12-11T23:36:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 60
maintainers: ["niklas-heer"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1486303221/9a81f83f-60bc-4fae-9cff-840c72d7ffb9"
---

Morrow is a small, statically typed programming language you embed in your app. You give a script a few functions it can call, set a budget for each run and let people change how your app behaves.

**Record a run, change the code and replay it offline.** Morrow shows which calls and results changed, down to individual fields. You can debug a tool that sends messages without sending another one.

[Morrow 1.4.0](https://github.com/morrow-lang/morrow/releases/tag/v1.4.0) adds [typed patches](https://github.com/morrow-lang/morrow/blob/HEAD/docs/patches.md), refined collections and [strict configuration layers](https://github.com/morrow-lang/morrow/blob/HEAD/docs/configuration.md). Trace a setting to its source or compare plans with and without an override. See the [migration guide](https://github.com/morrow-lang/morrow/blob/HEAD/docs/migrating-to-1.4.md).
