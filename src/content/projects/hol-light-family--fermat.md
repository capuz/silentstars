---
repo: "hol-light-family/Fermat"
name: "Fermat"
description: "A HOL Light formalization of Fermat's Last Theorem"
readmeQualityOk: true
url: "https://github.com/hol-light-family/Fermat"
language: "Standard ML"
languages: ["Standard ML", "OCaml"]
languagePcts: [72, 28]
stars: 6
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-12T23:07:32Z"
lastCommitAt: "2026-12-15T16:16:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 23
maintainers: ["jrh13"]
openGraphImageUrl: "https://opengraph.githubassets.com/dffcda74354170f1a5f2ea9d2d28a4ab0b571e64ffd74c252fdd42134e852ed1/hol-light-family/Fermat"
---

# Fermat's Last Theorem in HOL Light

A formal proof of Fermat's Last Theorem in
[HOL Light](https://github.com/jrh13/hol-light):

```
|- forall n x y z.
     3 <= n /\ ~(x = 0) /\ ~(y = 0) /\ ~(z = 0)
     ==> ~(x EXP n + y EXP n = z EXP n)
```

for natural numbers `n`, `x`, `y`, `z` (`FERMAT_LAST_THEOREM` in
`FLT/fermat_last_theorem.ml`). The theorem has no
hypothesis, and the proof assumes nothing beyond the three axioms of HOL Light (`ETA_AX`,
`SELECT_AX`, `INFINITY_AX`): no axiom is added and no theorem is taken on trust.

## Loading the proof

You need HOL Light at commit `18bf2086` or later, built in the usual way so that it has its
script `hol.sh`. This repository holds only its own files. The 180 files of HOL Light's
library that the proof reads are loaded from HOL Light itself: HOL Light looks for a file
first in the current directory and then in its own, so it must be started in the root of
this repository.

The recommended way loads the proof while HOL Light starts:

```
cd Fermat
HOL_ML_PATH=$PWD/init.ml /path/to/hol-light/hol.sh
```
