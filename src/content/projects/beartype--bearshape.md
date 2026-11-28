---
repo: "beartype/bearshape"
name: "bearshape"
description: "Runtime shape and dtype checking for NumPy, JAX, PyTorch, and CuPy arrays, powered by beartype."
readmeQualityOk: true
url: "https://github.com/beartype/bearshape"
homepage: "https://beartype.github.io/bearshape/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["beartype", "cupy", "jax", "numpy", "python", "pytorch", "runtime-validation", "shape-checking", "typing", "dtype-checking"]
stars: 13
forks: 1
openIssues: 2
closedIssues: 3
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-03-02T13:47:15Z"
lastCommitAt: "2026-11-28T12:07:33Z"
lastReleaseAt: "2026-03-31T10:18:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 55
maintainers: ["acecchini", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/095dca0f78b6f0b5f01c3cbb1f91ea8964948f7c9cb7f1c552188d398f7e9d28/beartype/bearshape"
---

# bearshape

Runtime shape and dtype checking for NumPy, JAX, PyTorch, CuPy, and
tree-structured containers, powered by
[beartype](https://github.com/beartype/beartype).

```python
from beartype import beartype
from bearshape import N, C
from bearshape.numpy import F32

@beartype
def normalize(x: F32[N, C]) -> F32[N, C]:
  return x / x.sum(axis=1, keepdims=True)
```

bearshape turns annotations such as `F32[N, C]`, `F32Like[~B, C]`,
`F32[Value("size")]`, and `Tree[F32[N], T]` into runtime-validated contracts.
Named dimensions are shared within a function call, so mismatched shapes fail at
the boundary instead of later in array code.

## Installation and candidate status

These docs describe the **unpublished 0.1.0rc1 candidate**, requiring Python
**3.11+** (tested on 3.11–3.14) and beartype **0.23.1**. `pip install bearshape`
currently installs the older
[PyPI release](https://pypi.org/project/bearshape/). To try the candidate from a
checkout in a Python 3.11+ virtual environment:

```bash
python -m pip install . numpy "beartype==0.23.1"
```
