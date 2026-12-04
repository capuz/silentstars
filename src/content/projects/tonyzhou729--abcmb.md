---
repo: "TonyZhou729/ABCMB"
name: "ABCMB"
description: "Python+JAX package for differentiable CMB+BBN computations. See https://abcmb.readthedocs.io/en/latest/ for documentation."
readmeQualityOk: true
url: "https://github.com/TonyZhou729/ABCMB"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [66, 34]
stars: 18
forks: 2
openIssues: 21
closedIssues: 16
watchers: 2
contributors: 4
recentReleases: 1
createdAt: "2025-10-06T20:39:38Z"
lastCommitAt: "2026-12-04T19:25:52Z"
lastReleaseAt: "2026-10-15T18:31:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 84
undervaluedScore: 60
maintainers: ["cgiovanetti", "TonyZhou729"]
openGraphImageUrl: "https://opengraph.githubassets.com/752a30a56382d0ae0555388687caa6dd869953a4e9c52aaddebcc142a663ec9a/TonyZhou729/ABCMB"
---

ABCMB

Autodifferentiable Boltzmann solver for the CMB (ABCMB) is a Python+JAX package for differentiable computation of the Cosmic Microwave Background.  ABCMB is **complete to linear order** in $\Lambda\rm{CDM}$ cosmology.  It computes the matter and CMB power spectra and includes effects like lensing, massive neutrinos, and a state-of-the-art treatment of the physics of recombination through the companion code [HyRex](https://github.com/TonyZhou729/HyRex).

## Installation
ABCMB is pip installable!  Just run
```
pip install ABCMB
```
We recommend always doing so in a conda environment, preferably even a clean one.

If you'd like to clone the repo instead, after cloning you can run
```
pip install .
```
from the code directory. 

Note that both methods of installing will automatically attempt to install JAX for CPU; to install for GPU, refer to the [JAX documentation](https://docs.jax.dev/en/latest/installation.html) for a quick JAX installation guide.
