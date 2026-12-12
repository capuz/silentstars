---
repo: "jkindrix/blood"
name: "blood"
description: "Systems programming language with algebraic effects, generational memory safety, multiple dispatch, and content-addressed builds. No hidden costs."
readmeQualityOk: true
url: "https://github.com/jkindrix/blood"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["algebraic-effects", "compiler", "language", "llvm", "memory-safety", "programming-language", "rust", "systems-programming"]
stars: 87
forks: 6
openIssues: 5
closedIssues: 4
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-01-09T07:51:54Z"
lastCommitAt: "2026-12-12T21:29:16Z"
status: "thriving"
tags: []
healthScore: 77
undervaluedScore: 39
maintainers: ["jkindrix", "imran31415", "skymoore"]
openGraphImageUrl: "https://opengraph.githubassets.com/d68725f68a60e7015281cb91386003d64d9cf5461320fb96b817d7feee250dc1/jkindrix/blood"
---

# Blood

**A research compiler exploring how five language ideas combine in one systems language.**

Blood is a one-person research project, built with AI assistance. It asks what happens when
you put these ideas in the same language:

- **Algebraic effects** (from Koka) — side effects declared in function signatures and handled by user code
- **Generational references** (from Vale) — references that detect use of freed memory at runtime, without a garbage collector or borrow checker
- **Linear and affine types** — values that must be used exactly once, or at most once
- **Multiple dispatch** (from Julia) — choosing an implementation by the types of all arguments
- **Content-addressed code** (from Unison) — identifying definitions by a hash of their contents

Some of these are implemented, some partly, and some not yet. The table below says which, and
[KNOWN_LIMITATIONS.md](https://github.com/jkindrix/blood/blob/HEAD/docs/KNOWN_LIMITATIONS.md) has the details. If a claim on this page turns
out to be wrong, please [open an issue](https://github.com/jkindrix/blood/issues).

> There are other, unrelated programming languages named Blood. This repository is
> `jkindrix/blood`.
