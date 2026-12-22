---
repo: "PolicyEngine/policyengine-core"
name: "policyengine-core"
description: "Core microsimulation engine for PolicyEngine models. Forked from OpenFisca-Core."
readmeQualityOk: true
url: "https://github.com/PolicyEngine/policyengine-core"
homepage: "https://policyengine.github.io/policyengine-core"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["benefit", "framework", "microsimulation", "tax"]
stars: 23
forks: 31
openIssues: 130
closedIssues: 244
watchers: 3
contributors: 60
recentReleases: 0
createdAt: "2022-10-01T14:51:22Z"
lastCommitAt: "2026-12-22T20:21:46Z"
lastReleaseAt: "2022-10-02T15:32:53Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 73
maintainers: ["anth-volk", "MaxGhenis"]
openGraphImageUrl: "https://opengraph.githubassets.com/c74bf5f8bac2a95b790e9b65932af62f5fd0b6be841ae0243153bfdd5e7ec1e2/PolicyEngine/policyengine-core"
discussionCount: 1
---

# PolicyEngine Core

A fork of [OpenFisca-Core](https://github.com/OpenFisca/OpenFisca-Core) that powers PolicyEngine country models (`policyengine-uk`, `policyengine-us`, `policyengine-canada`, `policyengine-il`, `policyengine-ng`) and the downstream apps and APIs. Provides the simulation engine, parameter tree, variable system, and reform machinery that each country package builds on top of.

## Install

```bash
pip install policyengine-core
```

Supports Python 3.11–3.14.

## Usage

Most users reach this package transitively through a country model. Import directly if you're building a new country model, writing a reform, or extending the core:

```python
from policyengine_core.simulations import Simulation
from policyengine_core.reforms import Reform
```

See the [documentation](https://policyengine.github.io/policyengine-core/) for API reference and tutorials.
