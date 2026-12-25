---
repo: "rchillyard/Number"
name: "Number"
description: "This project is about numbers: exact (1, e, π, 𝛙, √2, etc.), fuzzy e.g., 1836.152673426(32), or lazy e.g., cos(2π), as quantities (with units)"
readmeQualityOk: true
url: "https://github.com/rchillyard/Number"
language: "Scala"
languages: ["Scala"]
languagePcts: [98]
topics: ["algebra", "complex-numbers", "constants", "fuzzy", "pattern-matching", "quadratic-equation", "rational-numbers", "roots", "trigonometry", "lazy-evaluation"]
stars: 20
forks: 3
openIssues: 187
closedIssues: 507
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2020-12-07T19:56:56Z"
lastCommitAt: "2026-12-25T10:58:11Z"
lastReleaseAt: "2025-07-24T01:21:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 62
maintainers: ["rchillyard"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/319429373/cc045d29-b1f5-4724-8b1f-1176215fecb2"
discussionCount: 2
---

# Number

This project provides exact and fuzzy numeric computation with lazy evaluation in Scala.

## Key Features

* **Exact arithmetic wherever possible** - including π, e, and √2
* **Tracked error bounds** - inexact numbers carry their uncertainty
* **Lazy evaluation** - expressions optimize away precision loss
* **Multiple numeric domains** - angles, logarithms, roots, complex, and more
* **Quantities** which are based on (eager or lazy) numeric values together with their respective units.
* **Cats integration** - leverages typelevel algebra for abstract algebra

## Design Philosophy

For a comprehensive explanation of how Number maintains exact arithmetic and when to use approximate values, see:

📖 **[Exact vs Approximate Arithmetic](https://github.com/rchillyard/Number/blob/HEAD/docs/EXACT_VS_APPROXIMATE.md)** - Understanding materialization, symbolic
computation, and the `fuzzy` method

## Project Structure

Number is organized into multiple modules:
