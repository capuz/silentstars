---
repo: "dolphlabs/slang"
name: "slang"
description: "A statically typed language for server-side and network programming. spawn is M:N — green tasks on a worker pool, not a thread per connection. Accept, recv, and send park. Memory is managed at compile time: stack, scope-bound arena, or RC heap — no garbage collector, no lifetime annotations."
readmeQualityOk: true
url: "https://github.com/dolphlabs/slang"
homepage: "https://slang.dolphlabs.com/"
language: "Slash"
languages: ["Slash", "C"]
languagePcts: [57, 35]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 8
createdAt: "2026-08-24T00:10:47Z"
lastCommitAt: "2026-12-27T17:26:20Z"
lastReleaseAt: "2026-11-23T18:32:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["Xlaez"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1344338912/90c0a502-713f-42a7-b478-097b0497db22"
---

# slang

A statically typed language built primarily for server-side and
network programming.
`spawn` is M:N — green tasks on a worker pool, not a thread per
connection. Accept, recv, and send park. Memory is managed by a
compiler-inferred, deterministic **Scope-Owned (Tri-Tier)** runtime
(`runtime/sl_rc.c`, `runtime/sl_arena.c`, `runtime/sl_orc.c`) with
zero stop-the-world GC pauses; reference cycles are collected per-task
via Nim-ORC trial deletion, and those among objects tasks share by a
collector that runs beside the program (`runtime/sl_scc.c`). `slangc` emits C and your system `cc`
builds the binary.

**Built and maintained by [Dolphlabs](https://dolphlabs.com)** — Dolph
Tech Limited. If slang is useful to you, you can support its development at
[flossafrica.com/m/xlaez](https://flossafrica.com/m/xlaez).

## Documentation

Full documentation site: **<https://slang.dolphlabs.com/>**
