---
repo: "brianckeegan/nx-backbone"
name: "nx-backbone"
description: "Implementation of backbone functions and filtering for complex networks"
readmeQualityOk: true
url: "https://github.com/brianckeegan/nx-backbone"
homepage: "https://www.brianckeegan.com/nx-backbone/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["backbone-networks", "complex-networks", "networkx", "python", "filter", "graph-algorithms", "graph-analysis", "graph-learning", "hypergraph", "social-network"]
stars: 6
forks: 2
openIssues: 11
closedIssues: 96
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-02-11T20:56:01Z"
lastCommitAt: "2026-12-26T23:46:36Z"
lastReleaseAt: "2026-12-25T22:27:02Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 93
undervaluedScore: 83
maintainers: ["brianckeegan", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3456728736dfe1b70e86f1981b3152ce95cae214d3a00818970a230b728302fe/brianckeegan/nx-backbone"
---

# nx-backbone

Backbone extraction algorithms for complex networks, built on [NetworkX](https://networkx.org/).

This library provides about 110 functions across 15 modules for extracting backbone
structures from weighted, unweighted, bipartite, temporal, and higher-order
(hypergraph) networks. The public API is type-annotated (`py.typed`), and the
graph-in, graph-out functions dispatch to NetworkX backends such as
`nx-parallel`.

Full documentation: https://www.brianckeegan.com/nx-backbone/

## Installation

nx-backbone needs Python 3.12 or later and NetworkX 3.4 or later. Some statistical filters, the bipartite methods and several others also need NumPy and SciPy.

**From PyPI**

```bash
pip install "nx-backbone[full]"    # with NumPy and SciPy
pip install nx-backbone            # with NetworkX only
```

**With conda**, from the [`brianckeegan` channel](https://anaconda.org/brianckeegan/nx-backbone) (the package is not on conda-forge)

```bash
conda install -c brianckeegan -c conda-forge nx-backbone numpy scipy
```

**From source on GitHub**
