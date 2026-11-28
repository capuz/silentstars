---
repo: "coquand/unit"
name: "unit"
description: "Unit: a small dependent type checker with Automath segments as modules, and with it a formalisation of a model of univalent type theory over posets and simplicial sets"
readmeQualityOk: true
url: "https://github.com/coquand/unit"
language: "Haskell"
languages: ["Haskell", "Python"]
languagePcts: [68, 31]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-17T14:20:56Z"
lastCommitAt: "2026-11-28T12:04:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 47
maintainers: ["coquand"]
openGraphImageUrl: "https://opengraph.githubassets.com/8712ba2241c7687a97b0b73e618b5661fd277c34f6ba198cc04cac7c26b571d8/coquand/unit"
---

# Unit

**Unit** is a small proof checker for a dependent type theory with
definitions. Its module system is based on the segments of Automath.

See [building and checking](#building-and-checking) to run the checker,
the [developments](#developments) and [documents](#documents-doc) for the
mathematics, and the [language overview](#language-overview) for modules,
records and recursion.

## Featured developments

### Initiality for Russell type theory

At each fixed universe bound `N`, the term model of Ehrhard’s explicit-substitution
calculus is initial. For every Ehrhard model at that bound, the type of morphisms
from the term model to it is contractible. Russell judgements modulo conversion
correspond to elements of this initial model, so the unique morphism gives their
interpretation. The proof assumes univalence and replacement.
