---
repo: "illaitar/deblurring-is-solved"
name: "deblurring-is-solved"
description: "Deblurring framework aimed at accelerating the research of this field and improving overall accessibility"
readmeQualityOk: true
url: "https://github.com/illaitar/deblurring-is-solved"
homepage: "https://deblurring.io"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 19
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-21T19:36:48Z"
lastCommitAt: "2026-12-08T13:44:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 39
maintainers: ["illaitar"]
openGraphImageUrl: "https://opengraph.githubassets.com/570633bd3a4b72af5cb510e69048f7f95eea01ae0b8e4dd0352e650bfc1cb821/illaitar/deblurring-is-solved"
---

## Updates

- **2026-12-08** The weight files are in two Hugging Face repositories: [Illaitar/dbis](https://huggingface.co/Illaitar/dbis)
  for the versions that give the authors' outputs and [Illaitar/dbisf](https://huggingface.co/Illaitar/dbisf) for the fast
  ones; the test sets stay in [Illaitar/deblurring-test-sets](https://huggingface.co/datasets/Illaitar/deblurring-test-sets).
- **2026-12-08** The paper is on arXiv: [Deblurring Is Solved: An Open Framework for Making Motion Deblurring Reproducible and Accessible](https://arxiv.org/abs/2612.10878).
- **2026-12-02** The site moves to **[deblurring.io](https://deblurring.io)**. Release
  [v0.4.1](https://github.com/illaitar/deblurring-is-solved/tree/v0.4.1): 374 models of 212 sources, 14 more fast dbisf
  versions. Every planned measurement is done (20,768 of 20,840; the rest is the latency of BlurKernelSpace, which
  optimizes every frame on its own).
- **2026-12-02** The Benchmarks page opens with the Pareto front, our dbisf versions above it in orange, and ends with
  the ten metrics and their citations. A static page per method and per test set for search engines.
