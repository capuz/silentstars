---
repo: "erikmannerfelt/ridal"
name: "ridal"
description: "Simple (-ish) Ground Penetrating Radar software"
readmeQualityOk: true
url: "https://github.com/erikmannerfelt/ridal"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
stars: 9
forks: 0
openIssues: 32
closedIssues: 284
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2022-12-03T23:10:38Z"
lastCommitAt: "2026-12-22T12:42:40Z"
lastReleaseAt: "2026-06-11T14:24:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 96
undervaluedScore: 69
maintainers: ["erikmannerfelt"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/573943105/e22bb5fd-ca3a-462a-b047-337a1d2812a2"
---

https://github.com/erikmannerfelt/ridal/actions/workflows/rust.yml
)

#  Ridal — Speeding up Ground Penetrating Radar (GPR) processing

**Documentation: [ridal.readthedocs.io](https://ridal.readthedocs.io/en/stable/)**

The aim of `ridal` is to quickly and accurately process GPR data.
In one command, most data can be processed in pre-set profiles or with custom filter settings, and batch modes allow for sequences of datasets to be processed with the same settings.
It can be used from the command line, from Python, or through a browser GUI for looking at and interpreting the results.
Built in [rust](https://rust-lang.org/) with a high focus on testing and performance, `ridal` may be for you if large data volumes and strange fileformats are common issues.

The name is a take on the loosely defined "Data Abstraction Library" (DAL) projects like [GDAL](https://gdal.org) and [PDAL](https://pdal.org), but for radar.
A near-term goal of Ridal is to enable easy conversion between formats, such as `ridal convert input.rad output.dzt` (this is not yet implemented).
