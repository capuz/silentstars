---
repo: "kotlinz/kotlinz"
name: "kotlinz"
description: "Functional programming in Kotlin"
readmeQualityOk: true
url: "https://github.com/kotlinz/kotlinz"
homepage: "http://kotlinz.github.io/kotlinz/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["monad", "kotlin", "functional-programming", "kotlinz", "category", "category-theory"]
stars: 55
forks: 6
openIssues: 14
closedIssues: 182
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2016-06-06T15:51:23Z"
lastCommitAt: "2026-12-03T02:54:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "under_pressure"]
healthScore: 97
undervaluedScore: 55
maintainers: ["unhappychoice"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/60540718/4bab154d-7890-40f5-b16e-8040855fb686"
---

# Kotlinz

**Typed functional programming for Kotlin: higher-kinded type classes, data types, monad transformers and
category-theory constructs, with no dependencies.**

**[Documentation website](https://kotlinz.github.io/kotlinz/)** · **[API reference](https://kotlinz.github.io/kotlinz/api/)**

- Higher-kinded types via the lightweight `K1<F, A>` encoding, so `Functor`, `Monad`, `Traversable`, ... are
  ordinary interfaces you can write generic code against.
- A broad type-class hierarchy: from `Functor` / `Applicative` / `Selective` / `Monad` and `Foldable` /
  `Traversable` to `Filterable`, `Align`, MTL-style classes, `Comonad`, `Profunctor`, `Arrow`, `Decidable`,
  `Representable` and `Adjunction`, plus value-level `Eq` / `Order` / `Show` / `Hash`.
- Familiar data types (`Maybe`, `Either`, `Try`, `Validated`, `IO`, `State`, `Reader`, `Writer`, ...), persistent
  data structures (`LazyList`, `Chain`, `Tree`, `NonEmptyMap`, `ListZipper`, ...), effects (`Resource`, `Ref`,
  `Parser`, `Gen`, `Logic`) and 15 monad transformers.
- Profunctor optics (`Iso`, `Lens`, `Prism`, `Optional`, `Traversal`, `Getter`, `Fold`, `Setter`).
