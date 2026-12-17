---
repo: "kim-em/asm_extern"
name: "asm_extern"
description: "Verified assembly behind Lean's @[extern], checked with Kraken"
readmeQualityOk: true
url: "https://github.com/kim-em/asm_extern"
homepage: "https://kim-em.github.io/asm_extern/"
language: "Lean"
languages: ["Lean", "HTML"]
languagePcts: [49, 47]
stars: 5
forks: 1
openIssues: 2
closedIssues: 11
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-13T08:06:38Z"
lastCommitAt: "2026-12-17T05:32:43Z"
lastReleaseAt: "2026-12-17T04:32:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 63
maintainers: ["kim-em"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee24b86050f459dfb3dd7926471cfd0084e840366e8825518128fa4e81500b6e/kim-em/asm_extern"
---

# asm_extern: verified assembly behind Lean's `@[extern]`

Lean's `@[extern "sym"]` replaces a definition's compiled code with a call to a foreign symbol,
and Lean does not check that the two agree. With `asm_extern`, you write the function in x86-64
assembly and prove with [Kraken](https://github.com/AeneasVerif/kraken) that the assembly computes
the Lean definition; compiled code then calls the assembly.

The documentation is the manual, at <https://kim-em.github.io/asm_extern/>. Its source is in
[`manual/`](https://github.com/kim-em/asm_extern/blob/HEAD/manual).
To use `asm_extern` in your own package, start with the
[Quick start](https://kim-em.github.io/asm_extern/quick-start/).

## Building

```
lake build   # the library, the tests and the examples
lake test    # run the linked assembly and check the results
```
