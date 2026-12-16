---
repo: "tuned-org-uk/pyarrowspace"
name: "pyarrowspace"
description: "`arrowspace` for Python. A graph analysis and vector search library"
readmeQualityOk: true
url: "https://github.com/tuned-org-uk/pyarrowspace"
homepage: "https://www.tuned.org.uk/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["graph", "graph-algorithms", "graph-embeddings", "vector"]
stars: 18
forks: 4
openIssues: 2
closedIssues: 10
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-10-09T14:54:54Z"
lastCommitAt: "2026-12-16T16:21:02Z"
lastReleaseAt: "2026-01-16T03:44:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 44
maintainers: ["Mec-iS"]
openGraphImageUrl: "https://opengraph.githubassets.com/ceb5ed6c0b9d284375bebb0330b66c8d8e32eae1487cd33c078d7c0d7b256500/tuned-org-uk/pyarrowspace"
---

# pyarrowspace

Python bindings for [`arrowspace-rs`](https://github.com/Mec-iS/arrowspace-rs).

`arrowspace` is a graph-based analytics library for vector spaces, supported by a graph representation and a key-value store. The main use-cases targeted are: AI search capabilities as advanced vector similarity, graph characterisation analysis and search, indexing of high-dimensional vectors. Design principles described in [this article](https://www.tuned.org.uk/posts/010_game_changer_unifying_vectors_and_features_graphs).

For labs and tests please see [tests/](https://github.com/tuned-org-uk/pyarrowspace/tree/main/tests)

## Installation

### Core library

The core library ships as a compiled Rust extension. It only requires `numpy`, `pyarrow`, `pandas`, and `scikit-learn`:

```
pip install arrowspace
```

### Optional extras

Additional capabilities are available as optional extras:
