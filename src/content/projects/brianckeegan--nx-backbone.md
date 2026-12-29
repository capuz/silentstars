---
repo: "brianckeegan/nx-backbone"
name: "nx-backbone"
description: "Implementation of backbone functions and filtering for complex networks"
readmeQualityOk: true
url: "https://github.com/brianckeegan/nx-backbone"
homepage: "https://www.brianckeegan.com/nx-backbone/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["backbone-networks", "complex-networks", "networkx", "python", "filter", "graph-algorithms", "graph-analysis", "graph-learning", "hypergraph", "social-network"]
stars: 9
forks: 3
openIssues: 2
closedIssues: 123
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-02-11T20:56:01Z"
lastCommitAt: "2026-12-29T17:38:27Z"
lastReleaseAt: "2026-12-28T19:58:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 83
maintainers: ["brianckeegan"]
openGraphImageUrl: "https://opengraph.githubassets.com/0eb84a82db9d0d94f1c07f95740506391403d5f2620bece905666710090f1e0c/brianckeegan/nx-backbone"
---

Backbone extraction algorithms for complex networks, built on [NetworkX](https://networkx.org/).

A backbone keeps the edges of a network that matter for a question and drops the rest. A
method scores every edge of a NetworkX graph, and a filter keeps the edges that pass. There
are methods for weighted, unweighted, directed, bipartite and temporal networks, and for
hypergraphs, where a method returns the groups to keep.

**[Documentation](https://www.brianckeegan.com/nx-backbone/)** · [Quickstart](https://www.brianckeegan.com/nx-backbone/quickstart.html) ·
[Choosing a method](https://www.brianckeegan.com/nx-backbone/user_guide/choosing_method.html) ·
[Gallery](https://www.brianckeegan.com/nx-backbone/tutorials/graph_gallery.html)

## Installation

From PyPI:

```bash
pip install nx-backbone
```

With conda:

```bash
conda install -c brianckeegan -c conda-forge nx-backbone
```

The development version, from GitHub:

```bash
pip install "nx-backbone @ git+https://github.com/brianckeegan/nx-backbone.git"
```
