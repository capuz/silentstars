---
repo: "0x00-Community/j8"
name: "j8"
description: "0x00 Pure Rust JS Engine"
readmeQualityOk: true
url: "https://github.com/0x00-Community/j8"
homepage: "https://crates.io/crates/j8"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["garbage-collector", "interpreter", "javascript", "javascript-engine", "jit", "mlir", "no-std", "rust", "test262", "v8"]
stars: 191
forks: 7
openIssues: 8
closedIssues: 21
watchers: 0
contributors: 9
recentReleases: 5
createdAt: "2026-11-14T16:23:50Z"
lastCommitAt: "2026-12-22T12:47:53Z"
lastReleaseAt: "2026-12-07T08:27:13Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 94
undervaluedScore: 33
maintainers: ["Jabberwocky238", "ahpxex", "emmettlu"]
openGraphImageUrl: "https://opengraph.githubassets.com/899283de13c75852c0f77763f8664702820f904f56ec825f462f6643a3a542c3/0x00-Community/j8"
discussionCount: 2
---

# j8

### V8, rewritten in Rust.
**A bytecode interpreter, a JIT and a parallel garbage-collected heap ([paragc](https://crates.io/crates/paragc)).**

**🇺🇸 English** · [🇨🇳 简体中文](https://github.com/0x00-Community/j8/blob/HEAD/README.zh-CN.md)

---

## ⚡ What is j8

A JavaScript engine in Rust, layered like V8:

- **Bytecode:** all JS (including `eval` and `Function`) compiles to fixed-width three-address bytecode, the same instruction set WebAssembly compiles to. There is no AST interpreter.
- **JIT:** hot functions and loops become a speculative SSA graph, emitted as x86-64 or AArch64 machine code.
- **Heap:** [paragc](https://crates.io/crates/paragc). There is no `'static` and no global state.
- **Parsing:** oxc.

Core ECMAScript is covered except what [PLAN.md](https://github.com/0x00-Community/j8/blob/HEAD/PLAN.md) puts out of scope (Temporal, ShadowRealm, …).
`Intl` (Collator, NumberFormat, DateTimeFormat, PluralRules, ListFormat, Segmenter, Locale, RelativeTimeFormat, DisplayNames, DurationFormat) is the opt-in `intl` feature, built on ICU4X.
