---
repo: "sunnyadn/comprisk"
name: "comprisk"
description: "Scalable, scikit-learn-compatible competing-risks survival analysis in pure Python — CR random survival forest, Fine-Gray, cause-specific Cox, Aalen-Johansen CIF, Gray's test, and exact TreeSHAP. 10–22× faster than randomForestSRC on real EHR and 16.6–544× vs scikit-survival (n=5k→50k); scales to n=10⁶ in ~1 min."
readmeQualityOk: true
url: "https://github.com/sunnyadn/comprisk"
homepage: "https://sunnyadn.github.io/comprisk/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["biostatistics", "competing-risks", "machine-learning", "numba", "python", "random-forest", "random-survival-forest", "scikit-learn", "survival-analysis"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-27T16:06:05Z"
lastCommitAt: "2026-12-16T16:45:33Z"
lastReleaseAt: "2026-08-17T18:42:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 42
maintainers: ["sunnyadn", "Weiyan98"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cbbea3f8c3e365ae5d7e1d4026fd309bca7fc34ee969f7dc9a5bc2c82f3eaae/sunnyadn/comprisk"
discussionCount: 0
---

# comprisk

A Python toolkit for **competing-risks** survival analysis: a scalable,
scikit-learn-compatible competing-risks random survival forest plus the canonical
regression / non-parametric methods — Fine-Gray, Aalen-Johansen CIF, cause-specific
Cox — so applied researchers can drop the Python → R round-trip.

> **Status: alpha** — API may change before v1.0. Renamed from `crforest` in 0.3.1
> (`pip install comprisk`; `from comprisk import CompetingRiskForest`).
