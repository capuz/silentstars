---
repo: "VPRamon/NSB"
name: "NSB"
description: "Typed Rust library and CLI for modelling night-sky background and finding optimal observing windows."
readmeQualityOk: true
url: "https://github.com/VPRamon/NSB"
homepage: "https://vpramon.github.io/projects/nsb"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["airglow", "astronomy", "astrophysics", "moonlight", "night-sky", "observational-astronomy", "rust", "scientific-computing", "sky-background", "starlight"]
stars: 6
forks: 0
openIssues: 30
closedIssues: 105
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2026-04-26T19:17:06Z"
lastCommitAt: "2026-12-26T20:40:06Z"
lastReleaseAt: "2026-10-27T00:54:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 90
undervaluedScore: 65
maintainers: ["VPRamon", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e860fde888a17bb31c1e2e7305d1f0bfd74538d67c2aad0748b2d35fc1e0e09/VPRamon/NSB"
---

# NSB

**Night-sky background evaluation and observation planning for ground-based astronomy.**

NSB estimates the optical night-sky background at an observatory, UTC time,
and target direction. It also finds observing windows that satisfy sky-brightness,
Sun-altitude, and target-altitude constraints. Use the same Rust-powered scientific
engine from **Rust**, **Python**, the **command line**, or the
[**desktop explorer**](#desktop-explorer).

  Integrated starlight data product in Galactic coordinates; not a total NSB prediction.

## Scientific scope

NSB combines zodiacal light, integrated starlight, airglow and scattered
moonlight. The default configuration is a **planning model**, not an
observatory-calibrated prediction of absolute night-sky brightness.

In v0.3.0, Automatic Airglow selects the experimental PALACE Oxygen model
(`ParanalPalaceOxygenV1`), valid for the standard continuum geometry and
**zenith distances up to 60°**. Outside that domain NSB returns an explicit
error rather than substituting a different model. Select
`ParanalPalaceV1` for continuum-only calculations and broader geometries;
that is a different physical model, not a calibrated substitute.
