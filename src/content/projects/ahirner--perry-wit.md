---
repo: "ahirner/perry-wit"
name: "perry-wit"
description: "Compile TypeScript to WASM/I AoT - less bytes, better vibes 🦀"
readmeQualityOk: true
url: "https://github.com/ahirner/perry-wit"
homepage: "https://ahirner.github.io/perry-wit/"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 8
forks: 1
openIssues: 8
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-05T19:11:12Z"
lastCommitAt: "2026-12-11T18:55:31Z"
lastReleaseAt: "2026-11-29T19:19:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 58
maintainers: ["ahirner", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b1982c41c75bbd222e26b93e41fc2b102259d9fef710f2b54531707c130396a/ahirner/perry-wit"
---

# perry-wit

**Perry-WIT** compiles a static subset of TypeScript ahead-of-time into WebAssembly components targeting **WASI 0.3 (Preview 3)**.

Rather than embedding a JavaScript engine or in-Wasm interpreter (such as QuickJS or SpiderMonkey), Perry-WIT lowers TypeScript through
[Perry](https://www.perryts.com) HIR and typed SSA MIR built on [pliron](https://github.com/pliron-org/pliron) directly to native WebAssembly instructions, linking only the `#![no_std]` runtime and standard-library functions a program reaches.
An integer `add` export compiles to 100 bytes, and a string `trim` export stays under 6 KiB.
