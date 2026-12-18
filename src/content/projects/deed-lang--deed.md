---
repo: "deed-lang/deed"
name: "deed"
description: "The Deed programming language. Built for code that agents write and humans review."
readmeQualityOk: true
url: "https://github.com/deed-lang/deed"
homepage: "https://deed-lang.github.io"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["programming-language", "language", "capability-based-security", "compiler", "design-by-contract", "effect-system", "interpreter", "refinement-types", "rust", "type-checker"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 582
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-25T10:20:30Z"
lastCommitAt: "2026-12-18T09:52:38Z"
lastReleaseAt: "2026-08-07T18:36:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 54
maintainers: ["onatozmenn"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1311883857/b366b714-fe3b-4f22-a09c-d732ebb337d2"
---

A contract-first language where a function signature is a promise the compiler checks.
Built for code that machines write and humans review.

> **Status: the toolchain works; adoption is the open question.** The compiler lexes,
> parses, resolves names, checks types, contracts and effect rows, and runs programs through
> either the reference interpreter or a WebAssembly backend. `deed build` writes a core
> module, and `--component` writes a component when its exported values cross the canonical
> ABI. Programs get authority from explicit capabilities, with the same host rules in both
> engines. Value reuse lets a compiled walk hand its accumulator to a
> single-use `push` behind a call; the largest remaining technical work is
> wider component adapters. The largest project risk is simpler and measured:
> no public repository outside this organization contains known Deed source yet.
> [ROADMAP.md](https://github.com/deed-lang/deed/blob/HEAD/ROADMAP.md) keeps that distinction and the commands that measure
> it.

## Getting it

One line, on Linux or an Apple-silicon Mac:

```
$ curl -fsSL https://raw.githubusercontent.com/deed-lang/deed/main/install.sh | sh
```

On Windows:
