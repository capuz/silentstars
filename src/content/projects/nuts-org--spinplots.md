---
repo: "nuts-org/spinplots"
name: "spinplots"
description: "SpinPlots is a Python package built on top of NMRglue, designed to simplify the process of plotting NMR data."
readmeQualityOk: true
url: "https://github.com/nuts-org/spinplots"
homepage: "https://nuts-org.github.io/spinplots/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["nmr-data", "nmr-spectroscopy", "python", "nmr"]
stars: 5
forks: 4
openIssues: 4
closedIssues: 15
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2024-04-04T20:54:34Z"
lastCommitAt: "2026-12-15T14:38:05Z"
lastReleaseAt: "2026-03-11T10:28:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 70
undervaluedScore: 58
maintainers: ["carlosbornes", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1a7559ab3d603e645b435d765749da4776a120ff7b0f5145545d5be3da878ed/nuts-org/spinplots"
discussionCount: 1
---

# SpinPlots: Python NMR plots made easy

SpinPlots is a Python package designed to streamline the process of loading and plotting NMR data. Built on top of [NMRglue](https://www.nmrglue.com/), SpinPlots simplifies the plotting of NMR spectra. While NMRglue is a powerful tool for reading, processing, and analyzing NMR data, plotting with it can be cumbersome and code-intensive. SpinPlots addresses this by offering an intuitive interface for generating publication-ready plots with minimal effort.

## Quick Start

```python
from spinplots import read_nmr

# Plot a 1D spectrum
read_nmr("path/to/bruker/pdata/1").plot()

# Plot a 2D spectrum with projections
read_nmr("path/to/2d/pdata/1").plot(contour_start=1e5)
```
