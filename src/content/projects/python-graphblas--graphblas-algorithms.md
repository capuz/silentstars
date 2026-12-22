---
repo: "python-graphblas/graphblas-algorithms"
name: "graphblas-algorithms"
description: "Graph algorithms written in GraphBLAS"
readmeQualityOk: true
url: "https://github.com/python-graphblas/graphblas-algorithms"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["complex-networks", "graph-algorithms", "graph-analysis", "graph-analytics", "graph-datastructures", "graph-library", "graph-theory", "graph-theory-algorithms", "graphblas", "pydata"]
stars: 96
forks: 5
openIssues: 13
closedIssues: 4
watchers: 5
contributors: 3
recentReleases: 0
createdAt: "2022-03-31T04:48:09Z"
lastCommitAt: "2026-12-22T08:57:27Z"
lastReleaseAt: "2023-10-19T02:56:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 33
maintainers: ["eriknw"]
openGraphImageUrl: "https://opengraph.githubassets.com/dad35e1c39d7b180aa888a0644992ec8ff881da504165c2dce2d1bfcec970876/python-graphblas/graphblas-algorithms"
discussionCount: 0
---

`graphblas-algorithms` is a collection of GraphBLAS algorithms written using
[`python-graphblas`](https://python-graphblas.readthedocs.io/en/latest/).
It may be used directly or as an experimental
[backend to NetworkX](https://networkx.org/documentation/stable/reference/classes/index.html#backends).

Why use GraphBLAS Algorithms? Because it is _fast_, _flexible_, and _familiar_ by using the NetworkX API.

Are we missing any [algorithms](#Plugin-Algorithms) that you want?
[Please let us know!](https://github.com/python-graphblas/graphblas-algorithms/issues)

### Installation

```
conda install -c conda-forge graphblas-algorithms
```

```
pip install graphblas-algorithms
```

graphblas-algorithms depends on scipy: python-graphblas converts a NetworkX graph through a scipy
sparse array, and `adjacency_matrix`, `laplacian_matrix`, `normalized_laplacian_matrix`,
`bethe_hessian_matrix` and `tournament_matrix` return scipy sparse arrays.

## Basic Usage

First, create a GraphBLAS Matrix.

```python
import graphblas as gb

M = gb.Matrix.from_coo(
  [0, 0, 1, 2, 2, 3],
  [1, 3, 0, 0, 1, 2],
  [1., 2., 3., 4., 5., 6.],
  nrows=4, ncols=4, dtype='float32'
)
```
