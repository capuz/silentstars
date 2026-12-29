---
repo: "JonasMoss/univariateML"
name: "univariateML"
description: "An R package for maximum likelihood estimation of univariate densities."
readmeQualityOk: true
url: "https://github.com/JonasMoss/univariateML"
homepage: "https://jonasmoss.github.io/univariateML/"
language: "Lean"
languages: ["Lean"]
languagePcts: [71]
topics: ["estimation", "density", "maximum-likelihood"]
stars: 10
forks: 6
openIssues: 23
closedIssues: 116
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2019-08-06T20:06:58Z"
lastCommitAt: "2026-12-29T11:44:43Z"
lastReleaseAt: "2025-02-19T08:38:38Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 82
maintainers: ["JonasMoss"]
openGraphImageUrl: "https://opengraph.githubassets.com/b13ed83f635d527cff328e1344fcbdda3b8833716022aa19ed920017e225aa20/JonasMoss/univariateML"
---

# univariateML <img src="https://raw.githubusercontent.com/JonasMoss/univariateML/HEAD/bindings/r/man/figures/logo.png" align="right" width="94" alt="univariateML logo" />

univariateML combines **statistical software** and **a library of proofs**
for maximum likelihood estimation in univariate models.

The R package and C++ library fit distributions by searching for global
maxima. The proofs address when estimates exist, when they are unique,
and how they behave as the sample grows.

The software fits **97 distribution families** and provides probability functions for one more.
For **523 model configurations**, we have [proved in Lean](https://github.com/JonasMoss/univariateML/blob/HEAD/dev/research/existence-atlas/overview.md) when the
maximum exists and classified the ways it can fail to exist. Our
[asymptotics map](https://github.com/JonasMoss/univariateML/blob/HEAD/dev/research/asymptotics-coverage/README.md) covers **1,049 cases**, including data drawn from limiting distributions.
