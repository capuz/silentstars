---
repo: "LLVMParty/bv-server"
name: "bv-server"
description: "A small SMT solving server and wire-format toolkit for bit-vector and Boolean formulas."
readmeQualityOk: true
url: "https://github.com/LLVMParty/bv-server"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
stars: 8
forks: 3
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-04T23:40:45Z"
lastCommitAt: "2026-12-29T13:48:21Z"
status: "thriving"
tags: []
healthScore: 52
undervaluedScore: 21
maintainers: ["mrexodia", "Garfield1002"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad526d0968d7f53f16fba20d5853460e568142c24dde95746c583c052f4d11ac/LLVMParty/bv-server"
---

# bv-server

bv-server is a bit-vector expression service for binary analysis. Tools that lift machine code, for symbolic execution, deobfuscation, or IR experiments, send `QF_BV` expressions as a compact DAG, and the server solves, optimizes, or simplifies them.

It targets projects where client projects need bit-vector queries but should avoid embedding solver build systems. A client constructs a flat binary DAG, sends a length-prefixed request, and receives a model, unsat core, optimum value, or simplified expression. The server owns the solver and simplifier integrations.

## Clients

- C++: header-only C++17 package under `cpp/`.
- Python: dependency-free package under `python/`, installable with pip's `#subdirectory=python` support.
- Rust: `bv-wire` crate with an idiomatic `Context`/term/`Client` API; protocol internals are isolated for the server.

## Backends

- Solve and optimize: [`z3`](https://docs.rs/z3/latest/z3/), [`binbit`](https://github.com/bint-disasm/binbit), and the standalone `qfbvsmtrs` crate.
