---
repo: "0x00-Community/j8"
name: "j8"
description: "0x00 Pure Rust JS Engine"
readmeQualityOk: true
url: "https://github.com/0x00-Community/j8"
homepage: "https://crates.io/crates/j8"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["garbage-collector", "interpreter", "javascript", "javascript-engine", "jit", "mlir", "no-std", "rust", "test262", "v8"]
stars: 194
forks: 7
openIssues: 3
closedIssues: 28
watchers: 0
contributors: 9
recentReleases: 5
createdAt: "2026-11-14T16:23:50Z"
lastCommitAt: "2026-12-25T03:57:16Z"
lastReleaseAt: "2026-12-07T08:27:13Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 98
undervaluedScore: 34
maintainers: ["ahpxex", "Jabberwocky238"]
openGraphImageUrl: "https://opengraph.githubassets.com/03ef634a16c7683404a5ac14d18223b0d9322773e5d45d2ca459c4c2db02cc62/0x00-Community/j8"
discussionCount: 2
---

# j8

### V8, rewritten in Rust.
**A bytecode interpreter, a JIT and a parallel garbage-collected heap ([paragc](https://crates.io/crates/paragc)).**

English · [简体中文](https://github.com/0x00-Community/j8/blob/HEAD/README.zh-CN.md)

---

## What is j8

A JavaScript engine in Rust, layered like V8:

- **Bytecode:** all JS (including `eval` and `Function`) compiles to fixed-width three-address bytecode, the same instruction set WebAssembly compiles to. There is no AST interpreter.
- **JIT:** hot functions and loops become a speculative SSA graph, emitted as x86-64 or AArch64 machine code.
- **Heap:** [paragc](https://crates.io/crates/paragc). There is no `'static` and no global state.
- **Parsing:** oxc.

Core ECMAScript is covered except what [PLAN.md](https://github.com/0x00-Community/j8/blob/HEAD/PLAN.md) puts out of scope (Temporal, …).
`Intl` (Collator, NumberFormat, DateTimeFormat, PluralRules, ListFormat, Segmenter, Locale, RelativeTimeFormat, DisplayNames, DurationFormat) is the opt-in `intl` feature, built on ICU4X.
