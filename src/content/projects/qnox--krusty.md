---
repo: "qnox/krusty"
name: "krusty"
description: "Kotlin compiler written in Rust: a drop-in replacement for kotlinc with byte-for-byte identical JVM bytecode"
readmeQualityOk: true
url: "https://github.com/qnox/krusty"
homepage: "https://krustythecompiler.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["bytecode", "compiler", "jvm", "kotlin", "kotlin-compiler", "kotlin-compose", "kotlinc", "language-server", "lsp", "rust"]
stars: 19
forks: 3
openIssues: 17
closedIssues: 48
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-06-13T13:27:03Z"
lastCommitAt: "2026-12-30T10:53:12Z"
lastReleaseAt: "2026-12-29T13:33:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 55
maintainers: ["qnox"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1268389783/58331979-cef6-4811-ae2a-2b9cf2a10b7e"
fundingLinks: ["GITHUB:https://github.com/qnox"]
---

# krusty: a Kotlin compiler written in Rust

krusty is built to be a drop-in replacement for `kotlinc` on the JVM. For the Kotlin subset it
supports, it accepts `kotlinc`'s command-line flags and aims to emit `.class` files byte-for-byte
identical to `kotlinc`'s, from a single native binary. Three badges measure it against the applicable
cases of Kotlin's own `codegen/box` test suite. The conformance badge shows how much of that suite
it passes today: the share of cases whose `box()` test returns `OK`. The JVM byte-equality badge
shows how close its output is to `kotlinc`'s on the same cases: the matching leading bytes of each
paired `.class` file over the longer file length. The Native conformance badge independently shows
the share of Native-applicable cases that compile against the Kotlin/Native stdlib KLIB, link, run,
and return `OK`.

[Website](https://krustythecompiler.dev) · [Download](https://github.com/qnox/krusty/releases/latest) · [News: @qnox on X](https://x.com/qnox) · [Sponsor](https://github.com/sponsors/qnox)
