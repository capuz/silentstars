---
repo: "cleverlang/clever-wasm"
name: "clever-wasm"
description: "Formally verified WebAssembly 2.0 validator, fuel-metered VM, and AOT-C compiler written in CleverLang"
readmeQualityOk: true
url: "https://github.com/cleverlang/clever-wasm"
language: "Python"
languages: ["Python", "C"]
languagePcts: [45, 36]
stars: 12
forks: 0
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-25T19:59:24Z"
lastCommitAt: "2026-12-15T15:08:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 34
maintainers: ["betterclever"]
openGraphImageUrl: "https://opengraph.githubassets.com/53b38cebbbaac45731d003102839bf728b74db23787d457c8dd0a4b3fca45afb/cleverlang/clever-wasm"
---

**`clever-wasm`** is a formally verified WebAssembly 2.0/3.0 runtime written in [CleverLang](https://cleverlang.org) — shipping native **ARM64** and **x86_64 (AVX2)** JITs, a deterministic fuel-metered bytecode interpreter, a strict Wasm validator, an AOT-to-C11 compiler, and a native Linux 7.3.8 (`unkernel.wasm`) fiber host from one zero-`unsafe`, zero-heap source tree.

---

## Benchmarks

Pure general-purpose compilation (zero benchmark-specific matchers, strict IEEE-754, zero FMA contraction).
