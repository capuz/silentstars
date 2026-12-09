---
repo: "KarpelesLab/kataan"
name: "kataan"
description: "A high-performance JavaScript (ECMAScript) engine in pure Rust — usable as a Rust library, a C library, and a CLI. Tree-walking interpreter + register bytecode VM, with x86-64 JIT and WebAssembly engine tiers."
readmeQualityOk: true
url: "https://github.com/KarpelesLab/kataan"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["bytecode-vm", "compiler", "ecmascript", "interpreter", "javascript", "javascript-engine", "jit", "no-std", "parser", "pure-rust"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-06-04T00:16:56Z"
lastCommitAt: "2026-12-09T17:11:04Z"
lastReleaseAt: "2026-11-07T09:23:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 48
maintainers: ["MagicalTux"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0a5f5342f93aa00a51887012db454976b44831cc9e82d4e655ea0df80185919/KarpelesLab/kataan"
fundingLinks: ["GITHUB:https://github.com/MagicalTux"]
---

# Kataan

A high-performance **JavaScript (ECMAScript) engine written in pure Rust**, with
no foreign code on the critical path. Kataan is usable three ways — as a Rust
library, as a C library, and as a standalone command-line tool — the same
tri-modal model proven out in the sibling projects
[`purecrypto`](https://github.com/KarpelesLab/purecrypto) (cryptography) and
[`rsurl`](https://github.com/KarpelesLab/rsurl) (HTTP/curl).

> **Status: running and broadly conformant; advanced tiers in active build-out.**
> The lexer and the full ECMAScript parser are complete, and **one execution
> engine** runs every program: a **register bytecode VM** hosted by the
> interpreter runtime (`nbexec`), which owns the realm, the global environment,
> the built-in library, the job queues and the module loader. Scripts, modules,
> `eval`/`Function` code, generators, async functions, classes and `with` all
> compile to bytecode; every entry point — `kataan run`, the REPL, the C ABI,
> the web build, the embedding API and the Test262 runner — runs on it.
