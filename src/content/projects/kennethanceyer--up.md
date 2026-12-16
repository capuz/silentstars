---
repo: "KennethanCeyer/up"
name: "up"
description: "Self-hosted LLVM 18 compiled systems language with scope-based memory, native concurrency, and an interactive REPL."
readmeQualityOk: true
url: "https://github.com/KennethanCeyer/up"
homepage: "https://uplang.dev"
language: "LLVM"
languages: ["LLVM"]
languagePcts: [81]
topics: ["concurrency", "programming-language", "uplang", "compiler", "llvm", "self-hosting", "systems-programming"]
stars: 21
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2023-10-03T13:53:16Z"
lastCommitAt: "2026-12-16T09:07:46Z"
lastReleaseAt: "2026-12-14T11:29:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 55
maintainers: ["KennethanCeyer"]
openGraphImageUrl: "https://opengraph.githubassets.com/e59b7e19f320873e930ef8946379c18cc3e19edefd42b1feda3de322552f1d9b/KennethanCeyer/up"
fundingLinks: ["GITHUB:https://github.com/KennethanCeyer"]
---

A self-hosted LLVM 18 compiled systems language with scope-based memory, lightweight M:N concurrency, and expressive syntax.

> **Warning**
>
> **Experimental project under active development.** `up` is not finished and is not intended for production use. Language syntax, runtime internals, standard library packages, and compiler flags can change without notice.

`up` compiles directly to native machine code through [LLVM 18 IR](https://llvm.org/docs/LangRef.html) without a [tracing garbage collector](https://en.wikipedia.org/wiki/Tracing_garbage_collection), object [reference counting](https://en.wikipedia.org/wiki/Reference_counting), or C runtime files. The [self-hosted](https://en.wikipedia.org/wiki/Self-hosting_%28compilers%29) compiler (`src/` and `runtime/*.ll`) reclaims owned subtrees synchronously on lexical scope exit, isolates eligible cyclic graphs in detached micro-regions, validates non-owning handles with generational checks (`Weak<T>`), and compiles high-level pipelines, DSLs, and lightweight threads directly to native code.
