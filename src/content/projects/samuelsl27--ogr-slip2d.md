---
repo: "samuelsl27/OGR-Slip2D"
name: "OGR-Slip2D"
description: "Open-source geotechnical software: 2D slope stability (7 validated limit-equilibrium methods), finite-element groundwater seepage and probabilistic analysis, in Python."
readmeQualityOk: true
url: "https://github.com/samuelsl27/OGR-Slip2D"
homepage: "https://opengeorock.org"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["engineering", "finite-elements", "geotechnical", "limit-equilibrium", "open-source", "pyside6", "python", "rock-mechanics", "seepage", "slope-stability"]
stars: 22
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-07T17:16:40Z"
lastCommitAt: "2026-12-05T19:10:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 40
maintainers: ["samuelsl27"]
openGraphImageUrl: "https://opengraph.githubassets.com/37a74d74f4d8ba14cac2f1b82c27c55af32ae65d24b2b7016a190b055b3dc49d/samuelsl27/OGR-Slip2D"
---

# OGR Slip2D

### part of the **OpenGeoRock** suite

**Open-source geotechnical software, built in the open.**

Slope stability, groundwater flow and rock mechanics — in Python, readable,
tested and free.

**English** · [Español](https://github.com/samuelsl27/OGR-Slip2D/blob/HEAD/README.es.md)

[opengeorock.org](https://opengeorock.org) ·
[Contributing](https://github.com/samuelsl27/OGR-Slip2D/blob/HEAD/CONTRIBUTING.md) ·
[Rules for AI agents](https://github.com/samuelsl27/OGR-Slip2D/blob/HEAD/AGENTS.md) ·
[Licence](#licence)

---

## Why it exists

Almost every program a geotechnical engineer depends on is closed, expensive
and opaque — a black box at the centre of decisions about dams, slopes,
tunnels and foundations. When a factor of safety comes out at 1.32, there is
no way to read *why*.

OpenGeoRock rebuilds those tools in the open: a computation core in plain
Python, a modern desktop interface, and a test suite anyone can inspect.
**Every method ships with the reference case it was validated against**, so
results can be checked instead of believed.

---

## What OGR Slip2D does today

### Limit equilibrium

Ten methods, each validated against a reference case:
