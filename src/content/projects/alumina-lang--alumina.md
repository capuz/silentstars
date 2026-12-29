---
repo: "alumina-lang/alumina"
name: "alumina"
description: "A general purpose programming language"
readmeQualityOk: true
url: "https://github.com/alumina-lang/alumina"
homepage: "https://docs.alumina-lang.net"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["compiler", "programming-language"]
stars: 224
forks: 9
openIssues: 6
closedIssues: 2
watchers: 8
contributors: 2
recentReleases: 1
createdAt: "2021-11-10T02:01:10Z"
lastCommitAt: "2026-12-29T12:02:31Z"
lastReleaseAt: "2026-12-27T13:26:27Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 85
undervaluedScore: 32
maintainers: ["tibordp"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ec25179c5cda86ebfe9f6ede5cb5d898af0f44e7e861037ff75defdc792e503/alumina-lang/alumina"
discussionCount: 0
---

# Alumina Programming Language

Alumina is an imperative, general-purpose, statically typed, compiled system programming language.

Non-exhaustive list of distinguishing features:

- Module system and 2-pass compilation (no header files and forward declarations needed)
- Generics (duck-typed, similar to C++ templates but without SFINAE), protocols and mixins
  - Specialization is possible with `when` expressions
  - Opt-in dynamic polymorphism with dynamic dispatch ([`dyn` pointers](https://github.com/alumina-lang/alumina/blob/HEAD/examples/dyn.alu))
- Limited operator overloading (via `Equatable` and `Comparable` protocols)
- Block expressions
- Anonymous functions (including closures)
- Richer type system:
  - strong enums,
  - array slices,
  - named function types,
  - tuples,
  - first-class 0-sized types (unit/void, 0-sized arrays, structs with no fields, ...),
  - never type
- Hygienic expression macros
- [Stackful coroutines](https://github.com/alumina-lang/alumina/blob/HEAD/examples/coroutines.alu)
- [Compile-time constant evaluation](https://github.com/alumina-lang/alumina/blob/HEAD/examples/constants.alu) (including loops, function calls, etc.)
-…
