---
repo: "Pappulab/localCIDER"
name: "localCIDER"
description: "localCIDER - sequence analysis tool for disordered protein sequences"
readmeQualityOk: true
url: "https://github.com/Pappulab/localCIDER"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 28
forks: 14
openIssues: 2
closedIssues: 6
watchers: 3
contributors: 7
recentReleases: 0
createdAt: "2014-07-24T15:46:25Z"
lastCommitAt: "2026-12-28T13:33:48Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 95
undervaluedScore: 35
maintainers: ["alexholehouse"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5e473ae9f7bd79b7587a51705b698da9c552883336970a72e6efa0ab73a97f4/Pappulab/localCIDER"
---

# localCIDER

**localCIDER** is a Python package developed by the lab of [Rohit Pappu at Washington University in St. Louis](http://pappulab.wustl.edu/) for calculating and plotting parameters associated with intrinsically disordered proteins (IDPs) and disordered regions (IDRs). **localCIDER** is the Python backend for [CIDER](http://pappulab.wustl.edu/CIDER.html) (**C**lassification of **I**ntrinsically **D**isordered **E**nsemble **R**egions) - a webserver for the calculation of many of those same properties. Essentially, localCIDER lets you run CIDER's calculations locally, allowing you to create custom analysis pipelines which do not rely on the webserver.

This project was motivated by the need to rapidly and easily calculate the κ (kappa) parameter, as defined in the 2013 Das & Pappu PNAS paper [1], as well as provide a tool to easily plot a sequence on the diagram-of-states:
