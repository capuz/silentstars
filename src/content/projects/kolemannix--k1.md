---
repo: "kolemannix/k1"
name: "k1"
description: "k1 is a very good programming language"
readmeQualityOk: true
url: "https://github.com/kolemannix/k1"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["compiler", "language", "performance", "typetheory", "llvm", "virtual-machine", "ctfe", "futuristic"]
stars: 123
forks: 6
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 5
recentReleases: 5
createdAt: "2021-10-03T18:07:16Z"
lastCommitAt: "2026-12-21T19:50:29Z"
lastReleaseAt: "2026-12-18T19:00:06Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 88
undervaluedScore: 45
maintainers: ["kolemannix"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff83ea5c8488a5db6583ab25bbed7beab1fb9738b104881b1dd63ced9b25731c/kolemannix/k1"
---

designed for *both* the programmer and the computer

I spent years building the language I wished existed, and I hope you like it.

k1 tries to make fewer compromises. It has abilities, generics and compile-time execution, the features that make other compilers slow, and it still builds fast.

- *expressive*: machine-optimal algebraic data types with pattern matching, ad-hoc polymorphism, real generics, control flow with `never`, `defer` and `require`
- *runs fast*: native performance, automatic portable SIMD, precise and convenient memory management, C in, C out, and no runtime
- *builds fast*: very fast compile times, fully programmable builds
- *compile time*: limitless metaprogramming, one-line reflection, extensible syntax

## Install

To start using k1, you need to download the compiler and the core library. Run the following command; [read the script first](https://k1lang.org/install.sh) if that is your thing. This will put the compiler, language server, and module library under `~/.k1`.

```bash
curl -fsSL https://k1lang.org/install.sh | sh
```
