---
repo: "machopo/machopo"
name: "machopo"
description: "A WebAssembly browser from the future"
readmeQualityOk: true
url: "https://github.com/machopo/machopo"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-09T02:37:58Z"
lastCommitAt: "2026-12-26T23:39:15Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 80
undervaluedScore: 46
maintainers: ["wusyong"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d81b26d1bd432ac5276bcfa5da5605de75da9a93419cdf933046986105fddea/machopo/machopo"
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

The toolchain is pinned (`rust-toolchain.toml`); rustup installs it. On Linux
it also takes the headers of fontconfig and ALSA (`libfontconfig1-dev` and
`libasound2-dev`, or `fontconfig-devel` and `alsa-lib-devel`).
