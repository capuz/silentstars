---
repo: "timvieira/dyna-pi"
name: "dyna-pi"
description: "An interactive tool for analyzing, executing, and improving dynamic programming algorithms."
readmeQualityOk: true
url: "https://github.com/timvieira/dyna-pi"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 25
forks: 0
openIssues: 3
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-04-24T15:18:13Z"
lastCommitAt: "2026-12-29T17:50:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 53
maintainers: ["claude", "timvieira"]
openGraphImageUrl: "https://opengraph.githubassets.com/93737f8baa49637303b13f83f80b70ffdb01a80754215bb387dd240ee3d83d4c/timvieira/dyna-pi"
---

# `dyna-pi`: Dynamic Program Improvement

The **dynamic program improvement system** (`dyna-pi`) is an interactive tool for
analyzing and improving dynamic programming algorithms.  We developed this tool
because Finding a correct program with the optimal asymptotic runtime can be
unintuitive, time-consuming, and error-prone.  `dyna-pi` aims to automate this
laborious process.

**Key features**:

1) **Dyna language**: A high-level, domain-specific language for clear and concise dynamic program specification.
2) **Efficient solvers**: General-purpose solvers to execute Dyna programs, including agenda-based fixpoint iteration and semiring Newton's method.
3) **Static analysis**: Type analysis ([how it reasons about constraints](https://github.com/timvieira/dyna-pi/blob/HEAD/docs/local-propagation.md)) and worst-case time/space complexity analyses ([how to declare input sizes](https://github.com/timvieira/dyna-pi/blob/HEAD/docs/sizes.md)).
4) **Program transformations**: Meaning-preserving Dyna-to-Dyna transformations, which systematizes the repeated insights of numerous authors when speeding up algorithms.
