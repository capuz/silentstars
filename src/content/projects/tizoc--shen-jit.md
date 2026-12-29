---
repo: "tizoc/shen-jit"
name: "shen-jit"
description: "A self-bootstrapping JIT implementation of Shen"
readmeQualityOk: true
url: "https://github.com/tizoc/shen-jit"
homepage: "https://tizoc.github.io/shen-jit/"
language: "Shen"
languages: ["Shen"]
languagePcts: [73]
topics: ["compiler", "functional-programming", "jit", "jit-compiler", "language-implementation", "lisp", "prolog", "shen", "shen-language"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 6
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-11-05T13:56:41Z"
lastCommitAt: "2026-12-29T16:58:16Z"
lastReleaseAt: "2026-11-19T20:25:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 58
maintainers: ["tizoc"]
openGraphImageUrl: "https://opengraph.githubassets.com/887ae258f2a025ae8b2444443e068181b6de2979c653c1a088a79a052283ea9b/tizoc/shen-jit"
---

# Shen/JIT

A native implementation of [Shen](https://shenlanguage.org): every function compiles to machine code, through a
register bytecode and a whole-function JIT. The lowerer is written in Shen. The runtime, including
its ARM64 and x86-64 code generators, is written in [Shen/0](https://github.com/tizoc/shen-jit/blob/HEAD/src/runtime/README.md).

It passes the kernel's test suite, the extension tests and the contract examples, on macOS on arm64, on Linux on
x86-64 and arm64, and on Windows on x86-64.

**[The guide](https://tizoc.github.io/shen-jit/)** covers installing, using and building it. Its source is
[docs/guide.md](https://github.com/tizoc/shen-jit/blob/HEAD/docs/guide.md), and release archives carry it rendered.

Executables are on the [releases](https://github.com/tizoc/shen-jit/releases) page. From a checkout:

```sh
make deps
make
build/shen-jit
```

[Example applications](https://github.com/tizoc/shen-jit/blob/HEAD/docs/examples.md) include an HTTP service backed by SQLite,
a local Git client and tools for tracing calls in Shen and C. To explore this repository, see
[Reviewing changes](https://github.com/tizoc/shen-jit/blob/HEAD/docs/changes.md).
