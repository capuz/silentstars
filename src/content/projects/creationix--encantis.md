---
repo: "creationix/encantis"
name: "encantis"
description: "A fun language aimed to match wasm semantics, but with infix syntax and an more advanced type system."
readmeQualityOk: true
url: "https://github.com/creationix/encantis"
homepage: "https://encantis.revision.site/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 12
forks: 1
openIssues: 108
closedIssues: 388
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2021-10-03T16:40:20Z"
lastCommitAt: "2026-12-19T16:47:29Z"
lastReleaseAt: "2026-12-18T15:37:48Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 95
undervaluedScore: 79
maintainers: ["creationix"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d9cec77d58c6b4c2ee63b7fddd1d5819416292be422c781c64af7092f0683cc/creationix/encantis"
---

# Encantis

Encantis is a better wasm: a systems programming language designed from WebAssembly's instructions up. Each type is a few wasm values, each operator is the instruction its types pick, and each statement is a structured block, so what a line costs is plain from the line. It gives you direct control of memory and explicit types, and compiles to small wasm modules with no runtime.

| Encantis | wasm |
|---|---|
| `a + b`, `a / b` on `u32` | `i32.add`, `i32.div_u` (`i32.div_s` on `i32`) |
| `s: []u8` | two `i32` parameters: the address and the length |
| `p.y`, with `p: *Point` and `Point = (x: f32, y: f32)` | `f32.load offset=4` |
| `s[i] ?? 0`, with `s: []u32` | `i32.lt_u` against the length, then an `if` and an `i32.load` |
| `break when c`, with `c: bool` | `br_if $break` |
| `x.f(a)`, `larger(a, b)` of a [generic](https://github.com/creationix/encantis/blob/HEAD/learn/comptime.md) `larger` | a plain `call` |
| `max(a, b)` on `i32` | `i32.gt_s` and a `select` |
| `big to u32`, `f within i32`, with `big: u64`, `f: f64` | `i32.wrap_i64`, `i32.trunc_sat_f64_s` |
