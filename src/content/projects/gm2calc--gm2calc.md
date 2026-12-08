---
repo: "GM2Calc/GM2Calc"
name: "GM2Calc"
description: "Calculates MSSM and 2HDM contributions to the anomalous magnetic moment of the muon"
readmeQualityOk: true
url: "https://github.com/GM2Calc/GM2Calc"
homepage: "https://gm2calc.hepforge.org/"
language: "C++"
languages: ["C++"]
languagePcts: [75]
topics: ["cpp", "cplusplus", "hep-ph", "high-energy-physics", "hep"]
stars: 6
forks: 5
openIssues: 1
closedIssues: 2
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2015-08-04T10:23:59Z"
lastCommitAt: "2026-12-08T17:57:57Z"
lastReleaseAt: "2020-04-26T11:31:04Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 93
undervaluedScore: 80
maintainers: ["Expander"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0e69f8a9980ccbda5dd1470f27534ab1e2c2564b6f0f4d9b76ad8ec9698bba7/GM2Calc/GM2Calc"
---

GM2Calc
=======

GM2Calc calculates the new physics contributions to the anomalous
magnetic moment of the muon a_µ = (g-2)/2 in the real MSSM and in the
THDM at the 1- and leading 2-loop level.

 * Homepage:                https://gm2calc.hepforge.org
 * Source code repository:  https://github.com/gm2calc
 * Source code documentation: https://gm2calc.github.io
 * References:
   [[Eur.Phys.J. C76 (2016) no.2, 62](https://arxiv.org/abs/1510.08071)] and
   [[Eur.Phys.J. C82 (2022) no.3, 229](https://arxiv.org/abs/2110.13238)]

Quick start
===========

Build GM2Calc as follows:

    mkdir -p build
    cd build
    cmake ..
    make

Run GM2Calc with input files at the command line:

    bin/gm2calc.x --gm2calc-input-file=../input/example.gm2
    bin/gm2calc.x --slha-input-file=../input/example.slha
    bin/gm2calc.x --thdm-input-file=../input/example.thdm

Contents
========
