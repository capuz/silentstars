---
repo: "openmc-data-storage/openmc_data"
name: "openmc_data"
description: "Python package for processing nuclear data distribution in ACE and ENDF format into HDF5 format for use in OpenMC. Adapted from the openmc data repo."
readmeQualityOk: true
url: "https://github.com/openmc-data-storage/openmc_data"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 21
forks: 6
openIssues: 5
closedIssues: 4
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2024-01-27T21:23:38Z"
lastCommitAt: "2026-12-14T09:40:59Z"
lastReleaseAt: "2026-02-04T20:40:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 59
maintainers: ["shimwell", "psfazila02-hub"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ce647b0bba41bddc20d91b5e9e3a430ca22c31b76441e27d2da730fb0c1e894/openmc-data-storage/openmc_data"
---

# OpenMC Data

Aims to facilitate the use of different nuclear data libraries with OpenMC by
providing command line tools that process and download nuclear data automatically.

# Prerequisites

You should have already installed OpenMC, see the [docs](https://docs.openmc.org/en/stable/quickinstall.html) for installation instructions.

Some scripts (mainly the generate scripts) require [NJOY](https://github.com/njoy/NJOY2016) to be installed and
added to your path.
NJOY can be pip installed from the unofficial wheels in the
[shimwell/wheels](https://github.com/shimwell/wheels) repository, which puts the
`njoy` executable on your path:

```bash
python -m pip install --extra-index-url https://shimwell.github.io/wheels njoy2016
```

# Installation

The package is distributed on [PYPI](https://pypi.org/project/openmc-data/) and can be installed with pip.

```bash
pip install openmc_data
```

# Usage

Once installed several scripts are available in your terminal that are able to
download and process nuclear data.

The scripts accept input arguments, to find out the input arguments available
for a particular script run the script name with ```--help``` after the name.
For example:
