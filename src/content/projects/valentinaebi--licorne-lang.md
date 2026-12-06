---
repo: "ValentinAebi/licorne-lang"
name: "licorne-lang"
description: "Licorne is an experimental programming language exploring refinement types and language-based support for lightweight verification"
readmeQualityOk: true
url: "https://github.com/ValentinAebi/licorne-lang"
language: "Scala"
languages: ["Scala"]
languagePcts: [88]
topics: ["compiler", "programming-language", "refinement-types", "lightweight-verification"]
stars: 8
forks: 2
openIssues: 27
closedIssues: 17
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-09-05T21:17:52Z"
lastCommitAt: "2026-12-06T12:27:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 87
undervaluedScore: 69
maintainers: ["ValentinAebi"]
openGraphImageUrl: "https://opengraph.githubassets.com/74d4eeacd6a77a9774413b742e466b8c52baca01acfa934ff409ddeae52708a5/ValentinAebi/licorne-lang"
---

# The Licorne programming language 🦄

Licorne is an experimental Kotlin-like programming language exploring refinement types and language-based support 
for lightweight verification.

**[Language tour](https://github.com/ValentinAebi/licorne-lang/blob/HEAD/licorne-docs/language-tour.md) | [Example program](https://github.com/ValentinAebi/licorne-calculator-example)**

Some of Licorne's features:
 - Refinement types: `Int with it % 2 == 0`
 - Dependent integer range types: `[0 ..< array.length()]`
 - Nullable/non-nullable types
 - Function-wide bidirectional type inference
 - Smart casts (think of Kotlin's smart casts, but generalized to refinement types)
 - Automated type simplification
 - Constrained generics, with covariance and contravariance
 - Union and intersection types: `A | B`, `A & B`

## Disclaimer
Licorne is an early stage research language. It is quite unstable and we expect its compiler and standard library 
to contain bugs. You're of course still welcome to try it out!

## Code examples

Example program: [toy calculator](https://github.com/ValentinAebi/licorne-calculator-example)
