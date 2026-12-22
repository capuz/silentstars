---
repo: "victoria-lpt/umbra"
name: "umbra"
description: "Find hidden exoplanets from transit-timing variations (TTVs) of Kepler and TESS planets, with neural simulation-based inference and exact N-body refits. Web app + CLI."
readmeQualityOk: true
url: "https://github.com/victoria-lpt/umbra"
homepage: "https://huggingface.co/spaces/victoria-lpt/ttv-companion-finder"
language: "Python"
languages: ["Python"]
languagePcts: [75]
topics: ["astronomy", "astrophysics", "bayesian-inference", "deep-learning", "exoplanets", "machine-learning", "n-body-simulation", "python", "pytorch", "simulation-based-inference"]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-28T15:24:53Z"
lastCommitAt: "2026-12-22T10:40:23Z"
lastReleaseAt: "2026-12-10T14:56:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 40
maintainers: ["victoria-lpt"]
openGraphImageUrl: "https://opengraph.githubassets.com/edf4c8cf8a1530fc11a25a8824dbd823837aa5f42f3986004dfb144574768f34/victoria-lpt/umbra"
---

# TTV Companion Finder

**Find a hidden planet from the transit timing variations of one you can see.**

Given the mid-transit times of one planet, TTV Companion Finder works out which
non-transiting companion could cause the observed O − C, and says how far the data can
be trusted. A neural posterior trained on N-body simulations proposes companions in
seconds; an exact N-body refit then gives the verdict: **confirmed**, **ambiguous** or
**poor fit**. It runs as a local web app or from the command line (Python package
`ttv-companion-finder`, command `ttvcompanion`).

**Documentation: [victoria-lpt.github.io/umbra](https://victoria-lpt.github.io/umbra/)** ·
**Try it in the browser: [demo on Hugging Face](https://huggingface.co/spaces/victoria-lpt/ttv-companion-finder)** ·
[technical write-up on the Hugging Science blog](https://huggingface.co/blog/hugging-science/ttv-companion-finder)
