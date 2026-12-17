---
repo: "sdss/lvmdap"
name: "lvmdap"
description: "Local Volume Mapper Data Analysis Pipeline"
readmeQualityOk: true
url: "https://github.com/sdss/lvmdap"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [96]
stars: 5
forks: 1
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 15
recentReleases: 0
createdAt: "2023-11-06T15:56:00Z"
lastCommitAt: "2026-12-17T05:28:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 66
maintainers: ["sfsanchez72", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/59233577ab1d8ff043cef124954e8ed64f415675a3267e07a9169c227f7d0ca4/sdss/lvmdap"
---

# Local Volume Mapper Data Analysis Pipeline (LVM-DAP)

LVM-DAP analyzes spectra from the SDSS-V Local Volume Mapper. It fits the integrated spectrum, models the stellar continuum, measures emission lines, and writes spectral models and fit diagnostics. The YAML-driven pipeline accepts LVM exposures, generic row-stacked spectra (RSS), LVM simulations, and reconstructed FITS cubes in the original 3DCubeGen or named-extension LVM format.

## Version 2.1.6

- Bin native LVM SFrames into hexagonal apertures with `lvm-dap-bin-frame` and reconstruct spatial cubes from one or more SFrames with `lvm-dap-3dcube-gen`.
- Fit reconstructed cubes with the shared stellar and emission-line workflow. Named-extension LVM cubes carry their own mask, inverse variance, and instrumental line-spread function (LSF).
- The survey configuration uses the masked `nspline` continuum correction (`nsp_width: 51` Å), enables forced secondary measurements, and disables joint refinement.
- SIMBAD lookups can try alternate mirrors after a connection or service error. A TAP query error such as a busy-service response can still stop classification.
