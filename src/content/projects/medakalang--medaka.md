---
repo: "MedakaLang/medaka"
name: "medaka"
description: "A practical functional language"
readmeQualityOk: true
url: "https://github.com/MedakaLang/medaka"
homepage: "https://medaka-lang.dev"
language: "Shell"
languages: ["Shell", "C"]
languagePcts: [44, 32]
topics: ["compiler", "effect-system", "functional-programming", "llvm", "programming-language", "self-hosting", "type-inference", "webassembly"]
stars: 8
forks: 1
openIssues: 542
closedIssues: 3410
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-06-09T20:49:30Z"
lastCommitAt: "2026-12-27T17:41:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 58
maintainers: ["val-grasley", "medaka-bot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1264384998/2e0b75a8-04cc-448c-9bf2-0c303477a8ed"
---

Medaka sits between a cleaned-up OCaml, a practical Haskell, and a
garbage-collected Rust: Hindley-Milner inference, interfaces for ad-hoc
polymorphism, tracked effects, exhaustive pattern matching, and a small
standard library written in the language itself.

```
data Shape
  = Circle Float
  | Rect Float Float

area : Shape -> Float
area (Circle r) = 3.14159 * r * r
area (Rect w h) = w * h

main =
  let shapes = [Circle 1.0, Rect 3.0 4.0]
  println "areas: \{map area shapes}"
```

The quickest way to try it is the [playground](https://medaka-lang.dev), which
runs the full compiler in your browser. The [guide](https://medaka-lang.dev/guide/)
walks through the language from a first program to modules and tooling.
