---
repo: "abucnasty/clock-generator"
name: "clock-generator"
description: "get clocked"
readmeQualityOk: true
url: "https://github.com/abucnasty/clock-generator"
homepage: "https://clock.abucnasty.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
stars: 19
forks: 2
openIssues: 0
closedIssues: 175
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2025-11-05T05:56:21Z"
lastCommitAt: "2026-12-26T10:07:54Z"
lastReleaseAt: "2026-10-12T22:06:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 77
maintainers: ["abucnasty"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce835d07a39cba0825e8c593bce30a42b960fa652df0d3c2155e733034a6cd4e/abucnasty/clock-generator"
postedAt: "2026-12-24T11:00:26.910Z"
---

# Factorio Clock Generator

A clock generator for Factorio builds. Describe a build (its machines, inserters, belts, chests and drills, and the
rate it should make) and the generator simulates it tick by tick, works out when each inserter has to be enabled, and
gives you a blueprint of decider combinators that clock the inserters, so the build holds exactly its setpoint with
as few inserter wakeups as it can. It lists the clocks it could make, says which hold the rate and go back to it by themselves after a
supply stop or an output blockage, and selects one.

Use it on the site: <https://clock.abucnasty.dev>. The source is at
<https://github.com/abucnasty/clock-generator>.
