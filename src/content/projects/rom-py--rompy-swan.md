---
repo: "rom-py/rompy-swan"
name: "rompy-swan"
description: "SWAN spectral wave model plugin for rompy"
readmeQualityOk: true
url: "https://github.com/rom-py/rompy-swan"
homepage: "https://rom-py.github.io/rompy-swan/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ocean-modelling", "rompy", "swan", "waves", "python"]
stars: 7
forks: 3
openIssues: 6
closedIssues: 5
watchers: 3
contributors: 9
recentReleases: 0
createdAt: "2025-09-05T03:37:17Z"
lastCommitAt: "2026-12-01T23:53:08Z"
lastReleaseAt: "2026-07-26T23:24:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 75
maintainers: ["rafa-guedes", "benjaminleighton", "tomdurrant"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ea6d412c4ea4408ddfd611ea68a4e0c00d48a4ccdfc61f9b3e89fbfff232f36/rom-py/rompy-swan"
---

# rompy-swan

rompy-swan sets up and runs the [SWAN](https://swanmodel.sourceforge.io/) spectral wave model from Python or YAML. It is the SWAN plugin of [rompy](https://rom-py.github.io/rompy/), which provides the run period, data sources, model runs and backends shared by all models.

SWAN reads a command file, `INPUT`, whose commands come in a fixed order. rompy-swan describes each SWAN command as a validated Python object and writes the command file and its input files:

- **One component per SWAN command**: `CGRID`, `BOUNDSPEC`, `GEN3`, `BLOCK` and the others, with the same names and options as in the SWAN user manual.
- **Input grids and boundaries from data**: bathymetry, wind, currents and water levels from gridded datasets, and boundary spectra from wave model output.
- **Checks before SWAN runs**: invalid options and combinations SWAN refuses are caught when the configuration is built.
- **Times from the run**: in nonstationary mode, computation and output times come from the run period.
