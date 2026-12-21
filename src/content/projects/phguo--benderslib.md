---
repo: "phguo/BendersLib"
name: "BendersLib"
description: "A Benders Decomposition Library in Python"
readmeQualityOk: true
url: "https://github.com/phguo/BendersLib"
homepage: "https://benders.dev"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["benders-decomposition", "operations-research", "stochastic-programming", "logic-based-benders-decomposition", "mixed-integer-programming", "mathematical-programming", "optimization", "l-shaped-method"]
stars: 27
forks: 5
openIssues: 15
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 3
createdAt: "2021-05-09T12:57:27Z"
lastCommitAt: "2026-12-21T19:45:02Z"
lastReleaseAt: "2026-12-15T18:40:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "under_pressure"]
healthScore: 74
undervaluedScore: 61
maintainers: ["phguo", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/365753061/618d00be-7d86-40f2-a0c3-36c1996b5c27"
---

---

# BendersLib: A Benders Decomposition Library in Python

**BendersLib** (https://benders.dev) is a Python library that supports a range of Benders decomposition
variants, including 
[Classical Benders Decomposition](https://benders.dev/tutorials/classical.html),
[Combinatorial Benders Decomposition](https://benders.dev/tutorials/cbd.html),
[Generalized Benders Decomposition](https://benders.dev/tutorials/gbd.html),
[L-shaped Method](https://benders.dev/tutorials/lshaped.html),
[Integer L-shaped Method](https://benders.dev/tutorials/ilshaped.html),
and [Logic-based Benders Decomposition](https://benders.dev/tutorials/lbbd.html).

While BendersLib provides built-in implementations of 
these methods, it is designed to be extensible. Users can implement custom Benders 
decomposition methods by customizing [subproblem solvers](https://benders.dev/manual/sub.html#customization) and [cut generators](https://benders.dev/manual/cuts.html#customization),
and defining [callback functions](https://benders.dev/manual/callbacks.html) for [enhancement strategies](https://benders.dev/tutorials/enhance.html).
