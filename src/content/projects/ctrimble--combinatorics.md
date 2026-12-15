---
repo: "ctrimble/combinatorics"
name: "combinatorics"
description: "Java Combinatorics Bundle"
readmeQualityOk: true
url: "https://github.com/ctrimble/combinatorics"
language: "Java"
languages: ["Java"]
languagePcts: [88]
stars: 10
forks: 1
openIssues: 5
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2012-01-28T20:22:38Z"
lastCommitAt: "2026-12-15T23:36:17Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 74
undervaluedScore: 53
maintainers: ["claude", "ctrimble"]
openGraphImageUrl: "https://opengraph.githubassets.com/164bcb02ed4dffda69333f0090c771c84fb1bf470b3313c8032adfd28cc2b20f/ctrimble/combinatorics"
---

# Java Combinatorics

A Java library for generating and iterating over combinations and permutations
of a domain, with a focus on fast iteration.

Documentation, with a page for every order, is at
<https://ctrimble.github.io/combinatorics/>.

- **Combinations** and **permutations** are exposed as `Combinatoric`
  collections that can be iterated, streamed, indexed and sliced by `long`
  rank, so they can hold far more than `Integer.MAX_VALUE` results. `asList()`
  gives a `java.util.List` view where an API needs one.
- Handles **repeated elements** in a domain correctly (e.g. `{1,1,2,2,3}`).
- Supports **counting** the number of combinations/permutations without
  materializing them.
- Every collection is a **bijection with the natural numbers**: `unrank(long)`
  unranks and `rank(T[])` ranks, in the collection's order.
- Supports several **orders**: lexicographic, colexicographic and revolving
  door (Gray code) combinations, and lexicographic, reflected (Gray code) or
  transposition-ordered permutations.
- Works with **Java streams**: `stream()` is sized with the exact `long` size
  and `parallelStream()` splits by rank range.
