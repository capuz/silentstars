---
repo: "PolicyEngine/policyengine-uk"
name: "policyengine-uk"
description: "An open-source static tax-benefit microsimulation model for the UK."
readmeQualityOk: true
url: "https://github.com/PolicyEngine/policyengine-uk"
homepage: "https://policyengine.github.io/policyengine-uk/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["psl-cataloged", "economic-policy", "economics", "inequality", "policy", "poverty", "public-policy", "python", "tax", "united-kingdom"]
stars: 55
forks: 34
openIssues: 331
closedIssues: 1305
watchers: 4
contributors: 24
recentReleases: 0
createdAt: "2020-08-05T11:05:57Z"
lastCommitAt: "2026-12-24T22:38:43Z"
lastReleaseAt: "2022-04-13T18:22:13Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 94
undervaluedScore: 59
maintainers: ["MaxGhenis", "claude", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c34e30ca380445b8b7dd3914e10e7dfb47d9202256ed9be5d9fc7a8d892c983c/PolicyEngine/policyengine-uk"
discussionCount: 7
---

# PolicyEngine UK

> **For microsimulation, use [policyengine.py](https://github.com/PolicyEngine/policyengine.py).** Society-wide microsimulation — population aggregates and distributional or budgetary impacts — is moving to the managed `policyengine.py` bundle, which pins certified, calibration-gated datasets. **Direct microsimulation via `policyengine-uk` (`Microsimulation()`) is deprecated** and being migrated to `policyengine.py`. This package remains the home of the UK tax-benefit rules and household-level calculations. Microsimulation results are estimates.

PolicyEngine UK is [PolicyEngine](https://policyengine.org)'s microsimulation model of the UK tax-benefit system.
It uses the PolicyEngine Core microsimulation framework, which is based on [OpenFisca](https://openfisca.org). 

The elements are described in different folders. All the modelling happens within the `policyengine_uk` folder.

- The rates and other system parameters are in the `parameters` folder.
- The formulas and inputs are in the `variables` folder.
- This country package comes also with reforms in the `reforms` folder.
