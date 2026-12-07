---
repo: "tyilo/z4"
name: "z4"
description: "z3++"
readmeQualityOk: true
url: "https://github.com/tyilo/z4"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 31
forks: 1
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2019-10-12T11:23:37Z"
lastCommitAt: "2026-12-07T14:03:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 28
maintainers: ["tyilo"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef72b9164ed538b919d8f8262394d0217042af7b43f88ecf63b364647f45daf8/tyilo/z4"
---

# z4

[z3](https://github.com/Z3Prover/z3) with some improvements:

* `BitVec`:
  * Change the right shift operation to be logical instead of arithmetic

* Add the `ByteVec` class
* Add some helper methods for solving:
  * `easy_solve`
  * `easy_solve_unique`
  * `find_all_solutions`
  * `easy_prove`
  * `as_ints`

* Add some helper methods for optimizing:
  * `maximize`
  * `minimize`

* Add some helper functions for z3 variables/constants:
  * `BoolToInt`
  * `Sgn`
  * `TruncDiv`

# Features implemented upstream

These features were first provided by z4, before z3 included these features.
They have now been removed from z4.
