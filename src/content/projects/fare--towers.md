---
repo: "fare/towers"
name: "towers"
description: "Towers of Implementations in Cubical Agda"
readmeQualityOk: true
url: "https://github.com/fare/towers"
language: "Agda"
languages: ["Agda"]
languagePcts: [94]
stars: 17
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-14T17:27:31Z"
lastCommitAt: "2026-12-25T03:51:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 43
maintainers: ["fare"]
openGraphImageUrl: "https://opengraph.githubassets.com/9cb010b2126acca31d66a92870fbd6c655962ef7328ffdf2e1c76df3475d8750/fare/towers"
---

# Towers of Implementations in Cubical Category Theory

_Towers_ formalizes a theory of implementations and their composition in Cubical Agda.

An implementation relates an “abstract” computation to a “concrete” one.
Many logical properties of this relation may be used to ensure that
the concrete one can indeed be used to compute answers and behaviors
“as if” the abstract one had been computing “directly”.

Compared to previous approaches, my skew implementations:

  - Use two separate interfaces to cross from one computation to the other and back,
    kept coherent by being part of a common bridge exploiting a lot of symmetries.
  - Compose by recording a common future of the intermediate computation,
    without requiring either layer to be ahead of the other,
    and therefore *do not require synchronized observation points* where the semantics match.
  - Demonstrate how these properties can also be viewed as a runtime protocol
    to actually compute with these implementations, using univalence.
