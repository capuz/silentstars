---
repo: "RomanSpaceTelescope/roman-wfi-tools"
name: "roman-wfi-tools"
description: "Helper tools to peek, stream and analyze Roman data from MAST"
readmeQualityOk: true
url: "https://github.com/RomanSpaceTelescope/roman-wfi-tools"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 5
forks: 1
openIssues: 1
closedIssues: 109
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-07-08T18:53:59Z"
lastCommitAt: "2026-12-14T18:55:17Z"
status: "thriving"
tags: []
healthScore: 89
undervaluedScore: 59
maintainers: ["mjrfringes", "lanemeier7"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f49f63f4e979c24197f09815615fd3c4df179b58e9fff1e6e1ca183d067f969/RomanSpaceTelescope/roman-wfi-tools"
---

# roman-wfi-tools
(old roman-mast-tools)

Command-line tools and a Python API for Roman Space Telescope Wide Field
Instrument (WFI) data on [MAST](https://mast.stsci.edu/):

- find exposures on MAST and stream them straight into memory (no bulk
  download), or read local L2 files the same way;
- look at them, as FITS, PNGs, color composites, mosaics and browser zooms;
- run photometry on every detector (SCA), then merge, vet and trend
  catalogs across a program;
- calibrate L1 ramps, fit detector non-linearity, and trend engineering
  telemetry;
- run all of it on a SLURM cluster, continuously if you like.

New here? Read [the workflows](#workflows) to see what the tools do, then
follow [Getting started](#getting-started-step-by-step).

---

## Workflows

Each workflow lists its commands in order, with a comment for each. The
linked page walks through every step on real data. Every workflow is also
covered by an offline test on synthetic data
(`tests/test_workflow_N_*.py`, see [Tests](#tests)).
