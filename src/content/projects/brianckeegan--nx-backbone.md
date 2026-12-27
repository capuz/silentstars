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
openIssues: 1
closedIssues: 106
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-02-11T20:56:01Z"
lastCommitAt: "2026-12-27T18:24:45Z"
lastReleaseAt: "2026-12-25T22:27:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 85
maintainers: ["brianckeegan", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3456728736dfe1b70e86f1981b3152ce95cae214d3a00818970a230b728302fe/brianckeegan/nx-backbone"
---

# nx-backbone

Backbone extraction algorithms for complex networks, built on [NetworkX](https://networkx.org/).

A backbone keeps the links of a network that matter for a question and drops the rest.
This library has methods for weighted, unweighted, directed, bipartite, temporal and
higher-order (hypergraph) networks. A method scores every link of a NetworkX graph, and a
filter keeps the links that pass. The public API has type annotations (`py.typed`), and
the functions that take and return graphs can run on NetworkX backends such as
`nx-parallel`.

Full documentation: https://www.brianckeegan.com/nx-backbone/

## Installation

nx-backbone needs Python 3.12 or later. NetworkX, NumPy and SciPy are installed with it.

**From PyPI**

```bash
pip install nx-backbone
pip install "nx-backbone[viz]"    # with Matplotlib, for the plotting functions
```

**With conda**, from the [`brianckeegan` channel](https://anaconda.org/brianckeegan/nx-backbone) (the package is not on conda-forge)

```bash
conda install -c brianckeegan -c conda-forge nx-backbone
```

**From source on GitHub**
