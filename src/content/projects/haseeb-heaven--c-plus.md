---
repo: "haseeb-heaven/c-plus"
name: "c-plus"
description: "C+ (C Plus) — The safest next version C++ never shipped."
readmeQualityOk: true
url: "https://github.com/haseeb-heaven/c-plus"
homepage: "https://haseeb-heaven.github.io/c-plus/"
language: "C"
languages: ["C", "C++"]
languagePcts: [47, 34]
topics: ["c", "clang", "compiler", "cpp", "cpp20", "llvm", "parser", "memory-safety", "programming-language"]
stars: 12
forks: 1
openIssues: 13
closedIssues: 274
watchers: 1
contributors: 7
recentReleases: 5
createdAt: "2026-11-20T19:32:40Z"
lastCommitAt: "2026-12-23T10:43:28Z"
lastReleaseAt: "2026-12-14T22:13:43Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 59
maintainers: ["haseeb-heaven", "heaven-hm"]
openGraphImageUrl: "https://opengraph.githubassets.com/01085c4df9f2dc13dd6e28975c0b8c28697a3beca145227953527bc92d7b8225/haseeb-heaven/c-plus"
---

An experimental C-compatible language focused on compiler-assisted safety, deterministic cleanup, and native performance.

---

## ✨ What is C+?

C+ is a new programming language designed and handcrafted by me — a C extension language in the family of C3, Odin, and Zig, built around stronger compile-time and runtime safety.

## 🌐 Try it Online

- **Playground:** [Try it Online](https://haseeb-heaven.github.io/c-plus/playground/)
- **Website:** [haseeb-heaven.github.io/c-plus](https://haseeb-heaven.github.io/c-plus/)

In plain terms: if you know C, you already know how most C+ code reads. You write `.cp` source files with familiar C syntax, pointers, structs, and direct control over memory layout, and the `c+` compiler builds native executables that keep the C ABI and link existing C libraries unchanged. On top of C, C+ adds compiler-assisted bounds/lifetime checks, runtime guards, deterministic RAII cleanup (`class` + `drop()`), checked Safe-C (`*_s`) APIs, and an optional zero-heap CTL/STL standard library backed by arenas, pools, and datastacks.
