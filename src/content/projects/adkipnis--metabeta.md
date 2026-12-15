---
repo: "adkipnis/metabeta"
name: "metabeta"
description: "An amortized network for Bayesian mixed-effects models"
readmeQualityOk: true
url: "https://github.com/adkipnis/metabeta"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 8
forks: 0
openIssues: 1
closedIssues: 47
watchers: 3
contributors: 2
recentReleases: 5
createdAt: "2024-10-14T14:00:00Z"
lastCommitAt: "2026-12-15T17:00:47Z"
lastReleaseAt: "2026-11-23T18:55:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 79
maintainers: ["adkipnis"]
openGraphImageUrl: "https://opengraph.githubassets.com/aed0a2824a5b2246184ea6d5d95feffdc5ad0253e76d5cf17681be883d6a328c/adkipnis/metabeta"
---

Bayesian inference for GLMMs (generalized linear mixed-effects models) in under a second:

- **Full posterior in one call** for Gaussian, Bernoulli and Poisson outcomes: fixed effects,
  random effects, and their standard deviations (SDs) and correlations.
- **Priors as input**: you can change them without retraining, fit several at once, and compare models using
  Bayes factors.
- **Asymptotically exact**: Metropolis-Hastings refines the networks' posterior samples against the exact unnormalized posterior.
- **Diagnostics included**: every fit reports diagnostics and suggests a remedy.
- **A familiar workflow**: Results tables, per-group effects, pair plots and
  posterior predictive checks.

[Also available in R](#if-you-prefer-working-in-r) with [brms](https://github.com/paul-buerkner/brms) syntax.

## Installation

```bash
pip install metabeta
```

The pretrained checkpoints download from [Hugging Face](https://huggingface.co/adkipnis/metabeta) on first use.
