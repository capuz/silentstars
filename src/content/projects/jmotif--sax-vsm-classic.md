---
repo: "jMotif/sax-vsm_classic"
name: "sax-vsm_classic"
description: "SAX-VSM public release, visit our website for detail"
readmeQualityOk: true
url: "https://github.com/jMotif/sax-vsm_classic"
homepage: "http://jmotif.github.io/sax-vsm_site"
language: "Java"
languages: ["Java", "R"]
languagePcts: [67, 21]
topics: ["sax", "sax-vsm", "timeseries", "pattern-discovery", "cosine-similarity", "kdd", "java"]
stars: 95
forks: 30
openIssues: 0
closedIssues: 1
watchers: 14
contributors: 3
recentReleases: 2
createdAt: "2014-09-11T16:24:47Z"
lastCommitAt: "2026-12-05T19:38:34Z"
lastReleaseAt: "2026-12-04T07:39:24Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 85
undervaluedScore: 46
maintainers: ["seninp", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a986f0c482a4dcb46e6d2bcf49b0a6dc83652ef332a84c6f233db1e36633ce03/jMotif/sax-vsm_classic"
---

# SAX-VSM — interpretable time series classification

SAX-VSM is a Java implementation of the time series classifier from our ICDM 2013
paper: it discretizes series with sliding-window SAX, weights the resulting words
with tf·idf, and classifies by cosine similarity to one vector per class. The
library also includes a DiRect sampler for choosing the SAX parameters, a pattern
explorer that shows which subsequences drive a decision, and k-means and
hierarchical clustering on per-series tf·idf vectors. The
[project site](https://jmotif.github.io/sax-vsm_site/) has an algorithm primer. The
code is released under GPL-2.0.

**Also in:** Java ([SAX](https://github.com/jMotif/SAX)) · R ([jmotif](https://cran.r-project.org/package=jmotif)) · Python ([saxpy](https://pypi.org/project/saxpy/)) — related: [GI](https://github.com/jMotif/GI), [GrammarViz](https://github.com/GrammarViz2/grammarviz2_src), [conformance tests](https://github.com/jMotif/jmotif-conformance)

## Install

From Maven Central (also on [GitHub Packages](https://github.com/jMotif/sax-vsm_classic/packages)):
