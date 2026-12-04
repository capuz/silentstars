---
repo: "spoorendonk/bucket-graph-spprc"
name: "bucket-graph-spprc"
description: "Bucket graph labeling for the shortest path problem with resource constraints"
readmeQualityOk: true
url: "https://github.com/spoorendonk/bucket-graph-spprc"
homepage: "https://spoorendonk.dk/bucket-graph-spprc/"
language: "C++"
languages: ["C++"]
languagePcts: [70]
topics: ["column-generation", "labeling-algorithm", "operations-research", "optimization", "shortest-path", "spprc", "vehicle-routing", "vrp", "pricing-problem", "branch-and-price"]
stars: 31
forks: 6
openIssues: 18
closedIssues: 165
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-03-04T14:10:10Z"
lastCommitAt: "2026-12-04T20:20:42Z"
lastReleaseAt: "2026-11-11T13:19:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 97
undervaluedScore: 55
maintainers: ["spoorendonk"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1172617745/5300d740-e743-47af-b044-4481840bedf2"
---

# bucket-graph-spprc

*Bucket graph labeling for the shortest path problem with resource constraints*

Header-only C++ library and CLI: the bucket graph labeling algorithm of Sadykov, Uchoa & Pessoa
(2021), with extensions from Sadykov et al. (2026), for the Shortest Path Problem with Resource
Constraints (SPPRC) and vehicle routing variants. Paper: [arXiv:2606.30847](https://arxiv.org/abs/2606.30847).

## Problem

Given a directed graph $G = (V, A)$ with source $s$, sink $t$, reduced arc costs $\bar c_a$,
a set $\mathcal S$ of standard resources and a set $\mathcal R$ of other resources, the
resource constrained shortest path problem (RCSP) is

$$
\begin{aligned}
\min \quad & \sum_{k=1}^{n} \bar c_{a_k} + \sum_{R \in \mathcal R} R(P) \\
\text{s.t.} \quad
& \tau^r_0 = l^r_{v_0} && \forall r \in \mathcal S \\
& \tau^r_k = \max\lbrace l^r_{v_k},\ \tau^r_{k-1} + q^r_{a_k} \rbrace && \forall r \in \mathcal S,\ k = 1, \dots, n \\
& \tau^r_k \le u^r_{v_k} && \forall r \in \mathcal S,\ k = 0, \dots, n \\
& P = (v_0, a_1, v_1, \dots, a_n, v_n) \in \mathcal P
\end{aligned}
$$
