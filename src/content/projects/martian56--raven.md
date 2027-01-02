---
repo: "martian56/raven"
name: "raven"
description: "Raven is a new systems and application programming language designed to combine the performance and control of C++, the safety and modern features of Rust, the readability of Python, the structure of Java, and the simplicity of Go."
readmeQualityOk: true
url: "https://github.com/martian56/raven"
homepage: "https://raven.ufazien.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["new-programming-language", "programming-language", "compiler", "compiled-language", "concurrency", "cranelift", "garbage-collection", "goroutines", "native-code", "package-manager"]
stars: 118
forks: 37
openIssues: 426
closedIssues: 635
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2025-04-12T08:49:07Z"
lastCommitAt: "2027-01-02T08:37:16Z"
lastReleaseAt: "2027-01-02T08:11:56Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 91
undervaluedScore: 51
maintainers: ["martian56", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/901beb7c53b589c6cd74d62c5b2f513f276ff8da5e541033fee4c12e038f81b4/martian56/raven"
discussionCount: 2
postedAt: "2026-06-25T06:46:44.859Z"
---

A modern programming language built with Rust.<br/>
  Fast, safe, expressive, and easy to read.

  &middot;
  &middot;
  &middot;

## Why Raven

- Reads like Python with braces: classes, tuples, comprehensions, `x in xs`, f-string formatting, `len`/`sorted`/`enumerate` and the other builtins, named and default arguments, `x => x * 2` lambdas, inferred types.
- Runs at native speed: compiled through Cranelift into a native executable. On the benchmarks below it is ahead of Go on five of nine and level with C on dict, string and allocation-heavy code; Go allocates faster, and C and Rust stay ahead on tight integer and float loops.
- Compiles fast: a 10,000-line program builds in about 0.77 seconds, roughly four times faster than `go build` on the same program.
- Static typing with generics, traits, and sum types checked by an exhaustive `match`.
- A tracing garbage collector and `Result`/`Option` instead of `null`.
- Goroutines and channels that run in parallel across CPU cores (an M:N scheduler over a multi-threaded collector), with mutexes, wait groups, and `select`, and a C FFI for native libraries.
- A package manager (`rvpm`), one canonical formatter, and a VS Code extension.
