---
repo: "GekkGo/gekkzero"
name: "gekkzero"
description: "Zero-GPS, spoof-resistant, zero-alloc 6-DoF positioning engine in Rust"
readmeQualityOk: true
url: "https://github.com/GekkGo/gekkzero"
homepage: "https://zero.gekkgo.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["anti-spoofing", "embedded", "eskf", "gnss", "kalman-filter", "map-matching", "navigation", "no-std", "robotics", "ros2"]
stars: 5
forks: 9
openIssues: 28
closedIssues: 15
watchers: 2
contributors: 9
recentReleases: 3
createdAt: "2026-12-25T12:49:53Z"
lastCommitAt: "2026-12-29T07:55:51Z"
lastReleaseAt: "2026-12-28T05:08:02Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 71
maintainers: ["faseehfawaz", "daoyyy7777", "whtisusername"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c7d7feecd314c4908c45949b39b8afd11b452a2f4b900e4311371e4f00bd0c3/GekkGo/gekkzero"
discussionCount: 1
---

**An open-source positioning engine that does not take GPS at its word.**

Phones and cars usually believe whatever GPS tells them. GekkZero checks each fix against what the motion sensors felt. When the signal disappears it keeps going on those sensors, when a fix looks false it is refused, and every position comes with how far off it may be.

It is written in `no_std` Rust with no heap allocation: inertial dead reckoning, a 24-state error-state Kalman filter and layered GNSS integrity checks. It sits underneath a map, a fleet system or a robot. [Known limits](#status-and-limits) are listed as openly as the results.

[Quick start](#quick-start) · [Architecture](#architecture) · [Mathematics](#mathematics) · [Integrity](#gnss-integrity) · [Benchmarks](#benchmarks) · [Design RFC](https://github.com/GekkGo/gekkzero/blob/HEAD/docs/RFC-0001.md) · [Contributing](#contributing)

---

## Make your first contribution

You can start without navigation experience or a GPS receiver. Test a phone log parser with synthetic data, improve keyboard navigation in the demo, or try a guide and fix the first confusing step.
