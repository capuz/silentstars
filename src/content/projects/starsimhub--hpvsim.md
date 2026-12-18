---
repo: "starsimhub/hpvsim"
name: "hpvsim"
description: "Human papillomavirus simulator (HPVsim)"
readmeQualityOk: true
url: "https://github.com/starsimhub/hpvsim"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 20
forks: 7
openIssues: 18
closedIssues: 72
watchers: 6
contributors: 18
recentReleases: 3
createdAt: "2022-10-25T22:39:27Z"
lastCommitAt: "2026-12-18T05:41:32Z"
lastReleaseAt: "2026-11-02T23:32:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 69
maintainers: ["robynstuart", "cliffckerr"]
openGraphImageUrl: "https://opengraph.githubassets.com/4cda4fd8b0392dfc643d86b02a7ed94fa3d3bcb94538865f3eaf0e739d130079/starsimhub/hpvsim"
---

# Human papillomavirus simulator (HPVsim)

## About HPVsim

HPVsim is a flexible agent-based model for simulation HPV transmission
and progression through cervical disease to cancer. The model can be
parameterized with country-specific vital dynamics, structured sexual
networks, co-transmitting HPV genotypes, B- and T-cell mediated
immunity, and high-resolution disease natural history. HPVsim is
designed with a user-first lens: it is implemented in pure Python, has
built-in tools for simulating commonly-used interventions, has been
extensively tested and documented, and runs in a matter of seconds to
minutes on a laptop.

Version 3.0 of HPVsim is built on the [Starsim](https://starsim.org/)
modeling architecture. This is a significant shift from the v2 series:
the disease model, sexual network, demographics, interventions, and
analyzers are now Starsim modules, and the API changed accordingly. The
science is preserved — see the [migration guide](https://docs.hpvsim.org/migration.html)
for a full v2→v3 walkthrough. The v2 series is frozen aside from
critical bugfixes.
