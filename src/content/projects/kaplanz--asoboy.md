---
repo: "kaplanz/asoboy"
name: "asoboy"
description: "Cycle-accurate Game Boy emulation"
readmeQualityOk: true
url: "https://github.com/kaplanz/asoboy"
homepage: "https://rugby.zakhary.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["emulator", "gameboy", "ios", "libretro", "rust", "wasm"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-01-26T01:14:59Z"
lastCommitAt: "2026-12-29T17:38:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 35
maintainers: ["kaplanz"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd38434c0b521686ab03be306c4a0226fbef056dbb2d3e5b9c604d2a21d6bc7e/kaplanz/asoboy"
---

A cycle accurate emulator of the original 1989 Nintendo Game Boy.

[dep.badge]: https://deps.rs/repo/github/kaplanz/asoboy/status.svg
[dep.hyper]: https://deps.rs/repo/github/kaplanz/asoboy
[cli.badge]: https://img.shields.io/badge/frontend-cli-blue
[web.badge]: https://img.shields.io/badge/frontend-web-orange

> **Important**
>
>
> Consider this to be pre-alpha software. I make no guarantee of the stability
> of any documented APIs until the first official release.

## Goal

This project aims to provide high-accuracy emulation of all major components in
the SM83-based Nintendo Game Boy family of consoles. Each component is modular,
enabling them to be easily substituted for one another. In turn, this leads to
emulator instances supporting multiple implementations of core components with
different accuracy/performance margins.

> **Note**
>
>
> At this time, there are no plans to support the later Game Boy Advance, which
> has an entirely different architecture.
