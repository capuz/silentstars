---
repo: "PolicyEngine/policyengine-us"
name: "policyengine-us"
description: "The PolicyEngine US Python package contains a rules engine of the US tax-benefit system, and microdata generation for microsimulation analysis."
readmeQualityOk: true
url: "https://github.com/PolicyEngine/policyengine-us"
homepage: "https://policyengine.org/us"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["economics", "policy", "python", "tax", "united-states", "economic-policy", "poverty", "public-policy", "inequality"]
stars: 188
forks: 235
openIssues: 996
closedIssues: 5484
watchers: 4
contributors: 170
recentReleases: 0
createdAt: "2021-06-23T16:35:58Z"
lastCommitAt: "2026-12-26T20:40:40Z"
lastReleaseAt: "2024-03-22T15:27:08Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "community_hub", "fork_magnet"]
healthScore: 95
undervaluedScore: 51
maintainers: ["MaxGhenis", "anth-volk"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec79ba05b897f4dcdfe12e4822154f69501c8e0ad43e7423164a8c37a860ce6a/PolicyEngine/policyengine-us"
discussionCount: 137
---

# PolicyEngine US

> **For microsimulation, use [policyengine.py](https://github.com/PolicyEngine/policyengine.py).** Society-wide microsimulation — population aggregates and distributional or budgetary impacts — is moving to the managed `policyengine.py` bundle, which pins certified, calibration-gated datasets. **Direct microsimulation via `policyengine-us` (`Microsimulation()`) is deprecated** and being migrated to `policyengine.py`. This package remains the home of the US tax-benefit rules and household-level calculations. Microsimulation results are estimates — inspect dataset calibration at https://calibration-diagnostics.vercel.app/populace.

PolicyEngine US is a microsimulation model of the US state and federal tax and benefit system.

PolicyEngine US supports Python 3.11 through 3.14 and requires pandas 3 or
later. To install, run `pip install policyengine-us`.

This release requires `spm-calculator>=1.1.0,<1.2` (the canonical SPM threshold API, covering 2022–2036).
Previously published country versions retain their original dependency metadata;
when reproducing one of those versions, include the compatible calculator
explicitly, for example:
