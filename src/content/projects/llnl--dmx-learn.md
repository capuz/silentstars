---
repo: "llnl/dmx-learn"
name: "dmx-learn"
description: "A Python package for creating and training deep graphical models for heterogenous data."
readmeQualityOk: true
url: "https://github.com/llnl/dmx-learn"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [54, 45]
topics: ["python", "machine-learning"]
stars: 10
forks: 1
openIssues: 52
closedIssues: 162
watchers: 0
contributors: 13
recentReleases: 1
createdAt: "2023-08-14T16:22:58Z"
lastCommitAt: "2026-12-15T22:38:17Z"
lastReleaseAt: "2026-12-15T20:13:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 72
maintainers: ["adamwalder"]
openGraphImageUrl: "https://opengraph.githubassets.com/bee94c30321251d1ca85392179cef5dca2e6e1cd5623a948ddf0087248b979ba/llnl/dmx-learn"
---

# dmx-learn

> **The expert for mixture models on messy tables. Every model it fits is one
> you can read, rerun, and scale to a cluster.**

dmx-learn is a dedicated tool for **latent-variable graphical models on
heterogeneous tabular data**. It fits mixtures, hierarchical mixtures, HMMs,
and tree-structured models over records that mix continuous values, counts,
categories, sets, and variable-length sequences. Each field keeps its own
type, so there is no one-hot encoding and no rescaling. Every fit uses exact
EM or variational updates that you can inspect, and the same model runs
locally, with MPI, or on Spark.

dmx-learn stays narrow on purpose. It does not try to be a general
probabilistic or neural modeling platform. It aims to be exact, transparent,
and easy to reproduce. See [Scope and Non-Goals](https://github.com/llnl/dmx-learn/blob/HEAD/docs/scope.rst) for what is
in scope, what is deliberately left out, and the rule for adding new models.
