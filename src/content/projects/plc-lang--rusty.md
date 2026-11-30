---
repo: "PLC-lang/rusty"
name: "rusty"
description: "Structured Text Parser and LLVM Frontend"
readmeQualityOk: true
url: "https://github.com/PLC-lang/rusty"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["st", "iec61131", "rust", "llvm", "inkwell"]
stars: 378
forks: 82
openIssues: 140
closedIssues: 610
watchers: 9
contributors: 26
recentReleases: 0
createdAt: "2019-11-23T13:23:11Z"
lastCommitAt: "2026-11-24T15:42:53Z"
lastReleaseAt: "2026-07-29T10:52:01Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "community_hub"]
healthScore: 92
undervaluedScore: 37
maintainers: ["volsa", "ghaith", "Angus-Bethke-Bachmann"]
openGraphImageUrl: "https://opengraph.githubassets.com/ddbafbcde6ddc0439ff1191aa04e4ead5c6cdfc2f7809eded79024a713971439/PLC-lang/rusty"
discussionCount: 59
---

## Why RuSTy?

Structured Text is a popular language in the domain of automation. A standardized specification of the language ([IEC 61131](https://en.wikipedia.org/wiki/IEC_61131)) was published in the 90s. It was updated several times in the meantime, while its initial spirit - being built for cyclic, robust and deterministic automation applications - still applies.

Several automation platform suppliers built proprietary compilers and runtime libraries, native to the vendor's hard- and software platform.

RuSTy is aiming towards a **fast**, **modern** and **open-source** industry-grade ST compiler for a wide range of platforms, sticking close to the standard.

## Getting started

The easiest way to build this project is the provided [dev container](https://containers.dev/). Open the repository in [VS Code](https://code.visualstudio.com/docs/devcontainers/containers) and choose "Reopen in Container". The container is based on Ubuntu 26.04 and contains everything you need to run `cargo build`, `cargo test` and the `lit` test suite.

If you want to build the project natively, start [here](https://plc-lang.github.io/rusty/build_and_install.html).
