---
repo: "machopo/machopo"
name: "machopo"
description: "A WebAssembly browser from the future"
readmeQualityOk: true
url: "https://github.com/machopo/machopo"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-09T02:37:58Z"
lastCommitAt: "2026-12-18T05:30:44Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 80
undervaluedScore: 47
maintainers: ["wusyong"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e1f0ceb880b2ce508789af714e5c475d8ce83170773c3f35259d2d03e5a3087/machopo/machopo"
fundingLinks: ["GITHUB:https://github.com/wusyong"]
---

# machopo

A WebAssembly browser from the future: wasmtime runs WebAssembly scripts,
V8 runs JavaScript, and the DOM lives on its own garbage collector
([elise](https://github.com/wusyong/elise)), which wasm's GC objects share.

The documentation is in Traditional Chinese. Start with
`docs/architecture.md` (how it is built), `docs/limitations.md` (what it
doesn't do yet), `docs/testing.md` (the kinds of tests and how to run them)
and `rfcs/README.md` (the features since the MVP, each an RFC);
`docs/README.md` says what each document holds.

## Building and running

The toolchain is pinned (`rust-toolchain.toml`); rustup installs it.
