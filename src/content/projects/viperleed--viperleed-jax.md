---
repo: "viperleed/viperleed-jax"
name: "viperleed-jax"
description: "On-the-fly tensor LEED for ViPErLEED"
readmeQualityOk: true
url: "https://github.com/viperleed/viperleed-jax"
homepage: "https://www.viperleed.org"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 5
forks: 0
openIssues: 8
closedIssues: 4
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2024-01-02T13:19:37Z"
lastCommitAt: "2026-12-21T14:44:10Z"
lastReleaseAt: "2024-11-12T10:34:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 72
maintainers: ["fkraushofer", "michele-riva"]
openGraphImageUrl: "https://opengraph.githubassets.com/541b4506799f24f580990bb293020ff4e58d12c898746362849bc2820a8b7ad4/viperleed/viperleed-jax"
discussionCount: 0
---

# `viperleed-jax`

`viperleed-jax` is a plugin for the `viperleed.calc` Python package. It
computes tensor-LEED intensities on the fly with
[JAX](https://docs.jax.dev), which allows gradient-based structure
optimization and GPU acceleration. The `viperleed.calc` repository is
available under <https://github.com/viperleed/viperleed>.

ViPErLEED is an open-source package for quantitative low-energy electron
diffraction [LEED-*I*(*V*)]. Information on all parts of the ViPErLEED project
can be found at <https://www.viperleed.org>.

## Installation
`viperleed-jax` needs Python 3.11 or later and, at the moment, the
`viperleed-jax-plugin` branch of `viperleed`:

```console
python -m pip install "viperleed @ git+https://github.com/viperleed/viperleed.git@viperleed-jax-plugin"
python -m pip install "viperleed-jax @ git+https://github.com/viperleed/viperleed-jax.git"
```

See the documentation for details and for GPU support.

## Documentation
<https://www.viperleed.org/projects/viperleed-jax/>

## Reporting bugs
The preferred method of contacting the developers is via GitHub issues.
