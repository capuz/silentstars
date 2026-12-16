---
repo: "a-raining-day/Modal-Decomposition"
name: "Modal-Decomposition"
description: "Collect codes from web or libs and realize codes which can't find on Internet."
readmeQualityOk: true
url: "https://github.com/a-raining-day/Modal-Decomposition"
homepage: "https://pypi.org/project/Modal-Decomposition/"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["modal-decomposition"]
stars: 88
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-03-21T17:17:25Z"
lastCommitAt: "2026-12-16T16:46:25Z"
lastReleaseAt: "2026-11-21T18:32:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 35
maintainers: ["a-raining-day"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d71bfe8357c25e373a22fbb79a702ac3470cafc963567924b374519760d00ef/a-raining-day/Modal-Decomposition"
---

# Modal-Decomposition

`Modal-Decomposition` is a Python library of 15 modal decomposition methods
behind a common interface. Every method returns a `DecompositionResult` with
modes, optional residual, diagnostics and a configuration snapshot, and is
available both as a reusable class and as a one-call function.

- **All methods are implemented in this package** using NumPy/SciPy. No
  third-party decomposition library is required.
- **Two entry points**: `Class.X(**params).decompose(S, ...)` and
  `Function.X(S, ...)`.
- **Large-signal aware**: inputs are staged through temporary memmaps when the
  memory budget requires it, and outputs can be returned as memmaps.
- **Reproducible**: a process-level seed helper covers both the library seed
  and NumPy's legacy global RNG used by the noisy ensemble methods.

Current version: **0.5.1** · Python **>= 3.10** · License **Apache-2.0**
