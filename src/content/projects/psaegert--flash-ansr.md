---
repo: "psaegert/flash-ansr"
name: "flash-ansr"
description: "Fast Amortized Neural Symbolic Regression with Transformers and SimpliPy"
readmeQualityOk: true
url: "https://github.com/psaegert/flash-ansr"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["set-transformer", "symbolic-regression", "transformer", "amortized-symbolic-regression", "machine-learning", "natural-language-processing", "equation-discovery", "explainable-ai", "interpretable-ml", "python"]
stars: 11
forks: 2
openIssues: 1
closedIssues: 9
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-11-20T15:33:25Z"
lastCommitAt: "2026-12-06T12:23:58Z"
lastReleaseAt: "2026-06-30T22:11:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 70
maintainers: ["psaegert"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c9606f9428032caefebce0be8673263f5e461b124fcca4166dcfcae821af89f/psaegert/flash-ansr"
---

Flash-ANSR is a library for **amortized neural symbolic regression**: load a pretrained model, call `fit(X, y)`, and recover a symbolic expression for your tabular data, or train your own model. It is built for fast, ready-to-use inference.

# Publications
- Saegert & Köthe 2026, _Breaking the Simplification Bottleneck in Amortized Neural Symbolic Regression_ (ICML 2026) [https://arxiv.org/abs/2602.08885](https://arxiv.org/abs/2602.08885)

# Usage

Requires Python >= 3.12.

> **The published models need flash-ansr 0.19.1.** The v25.0-T8 models were trained with SimpliPy 0.14's rules.
> flash-ansr 0.20 uses SimpliPy 0.15, which does not load them, so `FlashANSR.load` stops with an error that names
> this install. To run them, install
>
> ```sh
> pip install "flash-ansr==0.19.1" "simplipy==0.14.8"
> ```
>
> and the examples below run unchanged. Models for flash-ansr 0.20 are coming soon.

```sh
pip install flash-ansr
flash_ansr install psaegert/flash-ansr-v25.0-T8-20M   # the reference checkpoint (see "Models")
```
