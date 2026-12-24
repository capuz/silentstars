---
repo: "pg83/str"
name: "str"
description: "Standalone x86-64 string and memory library in a custom SIMD DSL, pure-Python ELF compiler, SMT/Lean 4 proofs, and ML dispatch"
readmeQualityOk: true
url: "https://github.com/pg83/str"
homepage: "https://view.homelab.cam/view/db1f5e17dbf3f813d81e5b31734c4f954e51b0272322082dc06abc632f14c2d2/"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["avx2", "avx512", "bitwuzla", "compiler", "dsl", "elf", "formal-verification", "glibc", "libc", "linux"]
stars: 97
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 4
createdAt: "2026-11-02T21:55:58Z"
lastCommitAt: "2026-12-24T12:34:06Z"
lastReleaseAt: "2026-12-23T13:41:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 35
maintainers: ["pg83"]
openGraphImageUrl: "https://opengraph.githubassets.com/6bf87c47b414cf9d6475e7cbfdd9b1453b3898315ce62eb1b2eaf9d2b169cb30/pg83/str"
---

`str` implements [26 libc string and memory functions](https://github.com/pg83/str/blob/HEAD/dev/lab/str_abi.h#L102-L128) for x86-64, from `memcpy` and `strlen` to `memmem` and `strstr`.

**A few highlights**

- `str` beats the alternatives in the [benchmarks below](#benchmarks-vs-glibc-243).
- The [MIT license](https://github.com/pg83/str/blob/HEAD/LICENSE) lets you drop it straight into your own project!
- The whole library fits in a single `libstr.a`, has no dependencies and makes no system calls.
- It runs on Linux, FreeBSD and other x86-64 System V ELF targets.
- A [machine learning model](https://github.com/pg83/str/blob/HEAD/doc/dispatch-ml.md) tunes `str` at startup, even on CPUs it hasn't seen before.
- Parts of `str` have [formal correctness proofs](https://github.com/pg83/str/blob/HEAD/dev/proof/README.md) using Lean 4, Z3 and Bitwuzla.
- Did I mention it's faster than the alternatives?!
