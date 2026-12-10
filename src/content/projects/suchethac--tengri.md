---
repo: "suchethac/tengri"
name: "tengri"
description: "Differentiable SED Inference"
readmeQualityOk: true
url: "https://github.com/suchethac/tengri"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [51, 49]
stars: 11
forks: 4
openIssues: 251
closedIssues: 1132
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-21T21:52:01Z"
lastCommitAt: "2026-12-10T18:29:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 61
maintainers: ["suchethac", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/691695e945687422116233892e630041b255f13d0d0257dc45a56b12b1310d59/suchethac/tengri"
---

# tengri

Tengri is a panchromatic galaxy SED inference library, written in
JAX. The same forward model covers stellar populations, dust,
nebular emission, AGN, IGM, radio, and X-ray. Inference is modular
too: the `Fitter` interface borrows optimizers from `optax`, samplers
from `BlackJAX`, and variational inference from `NIFTy.re`, so new
fitting methods plug in without touching the physics. Gradients are
available everywhere, and they are exact.

Tengri is pre-1.0 and developed as a community effort. The API is
still moving in places, and the repository will move to the
`tengri-project` GitHub organization shortly, where collaborative
development and issue tracking will live going forward.

**Documentation:** [suchethacooray.com/tengri](https://suchethacooray.com/tengri/) · **Notebooks:** [`notebooks/`](https://github.com/suchethac/tengri/tree/main/notebooks)
