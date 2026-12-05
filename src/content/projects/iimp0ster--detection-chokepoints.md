---
repo: "iimp0ster/detection-chokepoints"
name: "detection-chokepoints"
description: "how to strangle threats"
readmeQualityOk: true
url: "https://github.com/iimp0ster/detection-chokepoints"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [44, 26]
stars: 72
forks: 11
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-02-25T03:32:36Z"
lastCommitAt: "2026-12-05T19:40:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 74
undervaluedScore: 33
maintainers: ["iimp0ster", "dependabot[bot]", "jennafrank"]
openGraphImageUrl: "https://opengraph.githubassets.com/89a06fa4b481415962c1c6ca7a078891287c51ef66319b164660d1cc89e0495b/iimp0ster/detection-chokepoints"
---

# Detection Chokepoints

> **TTPs evolve. Chokepoints don't.**

A detection engineering catalog organized by platform terrain, scoped routes and evidence. Each entry shows where a defender can observe a required interaction and what that observation supports.

Live site: [iimp0ster.github.io/detection-chokepoints](https://iimp0ster.github.io/detection-chokepoints/)

---

## Why This Exists

Kaspersky analyzed eight major ransomware operations in 2022 and found they all share the same core kill chain. External Remote Services, command and scripting interpreters, WMI, and LSASS credential dumping show up in every single group. Shadow copy deletion and service stopping appear in 7 of 8. The tools rotate constantly. The requirements don't.

That pattern is not ransomware-specific. We rebuilt the TTP overlap analysis across 5 attack chains using [Kitsune](https://github.com/christina23/kitsune), an AI-driven threat intelligence pipeline, correlating procedure-level data from 60+ vendor and government reports sourced via [ORKL](https://orkl.eu/). That work motivated comparing shared resource boundaries across explicitly modeled routes.
