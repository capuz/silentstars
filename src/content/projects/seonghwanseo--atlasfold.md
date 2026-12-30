---
repo: "SeonghwanSeo/atlasfold"
name: "atlasfold"
description: "Trainable protein folding and co-folding models with a protein language model."
readmeQualityOk: true
url: "https://github.com/SeonghwanSeo/atlasfold"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["protein-folding", "protein-language-model", "protein-structure"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-05-03T11:25:14Z"
lastCommitAt: "2026-12-30T11:08:48Z"
lastReleaseAt: "2026-12-30T11:09:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 39
maintainers: ["SeonghwanSeo"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed65713d112fb26382404d60c72f9f68565c4a8224b25087e3586214a814c3c7/SeonghwanSeo/atlasfold"
---

# AtlasFold

[\[Paper\]](https://www.biorxiv.org/content/10.64898/2026.09.04.749352v2), [\[PDF\]](https://github.com/SeonghwanSeo/atlasfold/blob/HEAD/docs/atlasfold.pdf)

The **Atlas family** is a collection of open protein models for sequence representation and structure prediction.
AtlasLM is a protein language model (PLM), while AtlasFold and AtlasFold-M are trainable PLM-based models for protein folding and co-folding, respectively.

AtlasFold achieves state-of-the-art accuracy among protein language model-based folding methods.
AtlasFold and AtlasFold-M predict structures without an MSA search.
This repository provides pretrained models, training and inference code, staged training configurations, and preprocessing workflows for monomer and multimer folding.

If you are interested in general biomolecular complex prediction, please check out [**K-Fold**](https://github.com/SeonghwanSeo/kfold).

## Installation

AtlasFold requires Python 3.10 or later.
A CUDA GPU is recommended for structure prediction.

Install the inference dependencies from PyPI:

```bash
pip install "atlasfold[fold]"
```

To use AtlasLM as a standalone protein language model:
