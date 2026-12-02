---
repo: "ETSInitiative/PETSIRD"
name: "PETSIRD"
description: "Data model and example code for PETSIRD"
readmeQualityOk: true
url: "https://github.com/ETSInitiative/PETSIRD"
homepage: "https://etsinitiative.org/"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [40, 36]
topics: ["positron-emission-tomography", "raw-data-access"]
stars: 17
forks: 21
openIssues: 22
closedIssues: 90
watchers: 2
contributors: 11
recentReleases: 0
createdAt: "2023-01-11T15:06:03Z"
lastCommitAt: "2026-12-01T23:50:52Z"
lastReleaseAt: "2025-11-08T14:36:18Z"
status: "thriving"
tags: ["needs_contributors", "fork_magnet"]
healthScore: 92
undervaluedScore: 79
maintainers: ["KrisThielemans", "casperdcl", "pre-commit-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3dc120c046684d00fbca968afe0e14689526cacfc33d951d8777f052d1dea9c/ETSInitiative/PETSIRD"
discussionCount: 1
---

# PETSIRD draft data model and examples

The purpose of this repo is to have a working example of a data model for PET imaging (list mode data). This is **not complete**.

## Background

The [Emission Tomography Standardization Initiative (ETSI)](https://etsinitiative.org/)
is working towards establishing a standard for PET Raw Data, called PETSIRD ("PET ETSI Raw Data").

The specification uses the [yardl](https://aka.ms/yardl) tool to define the model.
`yardl` can be used to read the specification (in the `model` directory) and
generate an SDK for both C++ and Python to read/write PETSIRD data.

Browse the [`model`](https://github.com/ETSInitiative/PETSIRD/blob/HEAD/model/README.md) directory to get an idea of the content of a PETSIRD file (or stream).

## To get started as a PETSIRD user

If you don't want to modify the yardl model, or modify the PETSIRD code, you probably don't need
this repository at all.

### Python-only users

Just `pip install petsird` or `conda install conda-forge::petsird`. More detail is in the [`python/README.md`](https://github.com/ETSInitiative/PETSIRD/blob/HEAD/python/README.md).
