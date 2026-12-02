---
repo: "gtopt-community/gtopt"
name: "gtopt"
description: "GTOpt: open-source energy-system optimization — generation, transmission, storage and demand expansion, SDDP hydrothermal scheduling, unit commitment and dispatch (LP/MIP)"
readmeQualityOk: true
url: "https://github.com/gtopt-community/gtopt"
homepage: "https://github.com/gtopt-community/gtopt"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [49, 48]
topics: ["capacity-expansion", "cpp", "energy-planning", "linear-programming", "optimization", "power-systems", "sddp", "cpp26", "emissions", "energy-system-modeling"]
stars: 38
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-11-17T22:00:12Z"
lastCommitAt: "2026-12-01T23:56:34Z"
lastReleaseAt: "2026-11-24T21:54:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["marcelomatus", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7830a860b24b2b314984722d715bce3c39fc495a5365a05b09727376c54155e6/gtopt-community/gtopt"
discussionCount: 14
---

**[Documentation](https://github.com/gtopt-community/gtopt/blob/HEAD/docs/) · [Publications](https://github.com/gtopt-community/gtopt/blob/HEAD/PUBLICATIONS.md) ·
[Who uses GTOpt](https://github.com/gtopt-community/gtopt/blob/HEAD/USERS.md) · [Contributing](https://github.com/gtopt-community/gtopt/blob/HEAD/CONTRIBUTING.md) ·
[Support](#support-and-services)**

**GTOpt — Generation, Transmission and storage Optimization** — is an
open-source solver for planning and operating power systems. It builds sparse
LP/MIP models of multi-stage systems and minimizes the expected discounted
cost of investment and operation (CAPEX + OPEX):

- **Expansion planning** of generation, transmission, storage and demand (GTEP).
- **Hydrothermal scheduling** with SDDP and cascade decomposition.
- **Unit commitment and economic dispatch**, single-bus or DC OPF with
  losses.

**One consistent model, from minutes to decades.** The same element
definitions and the same formulation of the energy system — electricity,
water (reservoirs, cascades, irrigation rights), fuels and LNG,
hydrogen, ammonia and heat — are used at every time scale:
