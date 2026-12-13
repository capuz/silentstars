---
repo: "pachterlab/edgePython"
name: "edgePython"
description: "Repository for edgePython which is a Python implementation of the Bioconductor edgeR package for differential analysis of genomics count data."
readmeQualityOk: true
url: "https://github.com/pachterlab/edgePython"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 107
forks: 9
openIssues: 0
closedIssues: 5
watchers: 2
contributors: 7
recentReleases: 3
createdAt: "2026-02-09T04:14:09Z"
lastCommitAt: "2026-12-13T19:20:50Z"
lastReleaseAt: "2026-11-29T18:36:45Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 45
maintainers: ["lakigigar", "saatvik-viniak", "chenyangsu"]
openGraphImageUrl: "https://opengraph.githubassets.com/12463a6a73067d9bc69a9ed509a8cd2fc3fd05078a41199e650d285a4522eb18/pachterlab/edgePython"
---

# edgePython

`edgePython` is a Python implementation of the Bioconductor `edgeR` package for differential analysis of genomics count data. It also includes a new single-cell differential expression method that extends the NEBULA-LN negative binomial mixed model with edgeR's TMM normalization and empirical Bayes dispersion shrinkage.

**edgePython 0.5.4 matches edgeR 5.0.** edgePython's version numbers follow edgeR's major version with a leading 0 (edgePython 0.5 corresponds to edgeR 5). Results are checked function by function against edgeR 4.99.8 and limma 3.99.2, the Bioconductor development versions that become edgeR 5.0, and agree to within numerical precision (typically a relative difference of 1e-8 or less). The reference values come from [tests/data/edger5_parity.R](https://github.com/pachterlab/edgePython/blob/HEAD/tests/data/edger5_parity.R) and are checked by [tests/test_edger5_parity.py](https://github.com/pachterlab/edgePython/blob/HEAD/tests/test_edger5_parity.py). Where edgeR 5.0 has a bug, edgePython does what edgeR intends instead; these cases are listed under [edgeR bugs corrected in edgePython](#edger-bugs-corrected-in-edgepython).
