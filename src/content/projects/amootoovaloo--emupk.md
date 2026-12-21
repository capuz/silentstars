---
repo: "amootoovaloo/emupk"
name: "emupk"
description: "Emulator of the 3D matter power spectrum and weak lensing spectra, with errors and derivatives"
readmeQualityOk: true
url: "https://github.com/amootoovaloo/emupk"
homepage: "https://amootoovaloo.github.io/emupk/"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [86]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2020-11-05T09:12:12Z"
lastCommitAt: "2026-12-21T14:45:25Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 38
maintainers: ["Harry45"]
openGraphImageUrl: "https://opengraph.githubassets.com/e73afd1a773f19f9a6a23e37b393b992f945d6c337ed0bc17e54efc1c3dd3779/amootoovaloo/emupk"
---

# emupk

**An emulator of the 3D matter power spectrum and weak lensing**

`emupk` predicts the non-linear matter power spectrum of CLASS in about a millisecond, with its error and its derivatives. It
uses Gaussian Processes for each part of

$$P(k, z) = A(z)\,[1 + q(k, z)]\,P_\mathrm{lin}(k, 0).$$

The median difference from CLASS is 0.003%, and the largest is 0.47%, over 200 test cosmologies.

## Install

```bash
git clone https://github.com/amootoovaloo/emupk.git
cd emupk
pip install .
```

## Use

```python
from emupk import Emulator

emulator = Emulator.load("models/emupk.npz")
cosmo = {"omega_cdm": 0.12, "omega_b": 0.0224, "ln10^{10}A_s": 3.044, "n_s": 0.965, "h": 0.67}

power = emulator.predict_power(cosmo, error=True, first_der=True)
power.mean, power.error, power.first_der
```

## Learn more

The **[documentation](https://amootoovaloo.github.io/emupk/)** has everything else:
