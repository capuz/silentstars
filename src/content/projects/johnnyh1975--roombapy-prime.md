---
repo: "johnnyh1975/roombapy-prime"
name: "roombapy-prime"
description: "Async Python client for iRobot's cloud: Prime/V4 robots over cloud MQTT and REST, and the cloud side of Classic robots (maps, mission history, parts). Typed, tested on real robots."
readmeQualityOk: true
url: "https://github.com/johnnyh1975/roombapy-prime"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 17
forks: 2
openIssues: 0
closedIssues: 80
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-07-11T05:06:13Z"
lastCommitAt: "2026-12-29T12:00:58Z"
lastReleaseAt: "2026-07-20T20:32:23Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 46
maintainers: ["johnnyh1975", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7f897ae4363df8c49d073708d1d2071f4d709b8a86b077043d5f97dbf5aca5d/johnnyh1975/roombapy-prime"
---

# roombapy-prime

An independent, async Python client library for **iRobot's cloud**, for both
robot generations:

- **Prime/V4 robots** — the successor line to the Classic devices — are
  reached entirely through it: login, cloud MQTT (state, commands, live
  map) and the REST API (maps, favorites, schedules, mission history).
- **Classic robots** (900 series, i/s/j series) are controlled locally by
  [roombapy](https://github.com/pschmitt/roombapy). This library carries
  their **cloud side**: maps (`pmaps`), mission history, part counters,
  favorites and automations.

One login per account serves every robot on it (`CloudAccount`).
