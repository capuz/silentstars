---
repo: "afermg/cp_measure"
name: "cp_measure"
description: "Morphological features from images and masks made easy."
readmeQualityOk: true
url: "https://github.com/afermg/cp_measure"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["computer-vision", "data-science", "imaging", "microscopy"]
stars: 53
forks: 13
openIssues: 4
closedIssues: 34
watchers: 0
contributors: 12
recentReleases: 3
createdAt: "2024-08-19T00:26:35Z"
lastCommitAt: "2026-12-16T16:44:13Z"
lastReleaseAt: "2026-11-24T05:41:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 60
maintainers: ["timtreis", "afermg"]
openGraphImageUrl: "https://opengraph.githubassets.com/a71f4fee0c5744f5f88c73831b2173007f1fe99f2a60c135cff1bb65a72da920/afermg/cp_measure"
---

# cp_measure: Morphological features for imaging data

Do you need to use [CellProfiler](https://github.com/CellProfiler) features, but you want to do it in a programmatic way? Look no more, this package was developed by and for the click-a-phobic scientists.

### Preprint

[Here](https://arxiv.org/abs/2507.01163) is the preprint. Published as a workshop paper for ICML 2025's CODEML.

```
@article{munoz2025cpmeasure,
  title={cp\_measure: API-first feature extraction for image-based profiling workflows},
  author={Mu{\~n}oz, Al{\'a}n F and Treis, Tim and Kalinin, Alexandr A and Dasgupta, Shatavisha and Theis, Fabian and Carpenter, Anne E and Singh, Shantanu},
  journal={arXiv preprint arXiv:2507.01163},
  year={2025}
}
```

## Install

Python 3.11 or newer.

```bash
pip install cp-measure            # NumPy/SciPy backend
pip install "cp-measure[numba]"   # optional, faster backend
```

## Quick start

`featurize` measures CellProfiler's per-object features (all families except neighbors) for a batch of images and masks in one call. The example below runs on a 512 x 512 Cell Painting crop with nuclei and cell masks.
