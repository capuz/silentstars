---
repo: "bobbyyyan/scorch"
name: "scorch"
description: "Sparse tensors and JIT-compiled kernels in Python with a PyTorch-compatible API"
readmeQualityOk: true
url: "https://github.com/bobbyyyan/scorch"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 8
forks: 1
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 15
recentReleases: 0
createdAt: "2022-10-19T21:51:20Z"
lastCommitAt: "2026-12-05T19:18:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 59
maintainers: ["bobbyyyan"]
openGraphImageUrl: "https://opengraph.githubassets.com/4443fec9ba5d0c13850d64204252fdede6edad6ddbcd08295b30269a3a269eca/bobbyyyan/scorch"
---

[Installation](#installation) · [Quickstart](#quickstart) · [Formats](#storage-formats) ·
[How it works](#how-scorch-compiles-an-operation) · [Performance](#performance) ·
[Documentation](#documentation) · [Citation](#citation)

Scorch generates, compiles and caches a C++ kernel for each sparse tensor
operation and each combination of operand storage formats. It works on ordinary
PyTorch tensors: under `import scorch as torch`, `torch.matmul` and `torch.einsum`
run on Scorch, and every other name is PyTorch's own.

```python
import scorch as torch                    # torch.matmul and torch.einsum now run on Scorch

dense = torch.rand(4096, 4096)
A = torch.where(dense < 0.01, dense, 0.0).to_sparse_csr()   # a PyTorch CSR tensor, 1% nonzero
X = torch.rand(4096, 256)

Y = torch.matmul(A, X)                    # Scorch's CSR × dense kernel; Y is a torch.Tensor
```

Storage formats are part of the program. Each mode of a tensor is dense,
compressed or coordinate, and Scorch compiles a kernel for the combination it is
given:
