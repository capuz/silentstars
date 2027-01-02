---
repo: "abucnasty/clock-generator"
name: "clock-generator"
description: "get clocked"
readmeQualityOk: true
url: "https://github.com/abucnasty/clock-generator"
homepage: "https://clock.abucnasty.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
stars: 19
forks: 2
openIssues: 0
closedIssues: 175
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2025-11-05T05:56:21Z"
lastCommitAt: "2027-01-02T09:31:54Z"
lastReleaseAt: "2026-12-24T05:21:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 77
maintainers: ["abucnasty"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce835d07a39cba0825e8c593bce30a42b960fa652df0d3c2155e733034a6cd4e/abucnasty/clock-generator"
postedAt: "2026-12-24T11:00:26.910Z"
---

# Factorio Clock Generator

Design circuit clocks for Factorio builds. Give the generator a build (machines, inserters, belts, chests, mining
drills) and its setpoint. It simulates each tick, finds enable windows for each inserter, and outputs a combinator
blueprint. The clock holds the setpoint with as few inserter wakeups as it can. It shows which clocks recover from a
supply stop or output blockage, and recommends one.

Use the site at <https://clock.abucnasty.dev>.

## Quick start

1. Open <https://clock.abucnasty.dev>.
2. Paste a blueprint, make a build in the Layout view, or open an example.
3. Set your research profile, setpoint and copies, then click **Generate**.
4. Copy the clock blueprint into Factorio and wire it to your inserters.

Guides for new users:

- [Paste a blueprint of your build](https://github.com/abucnasty/clock-generator/blob/HEAD/docs/user/paste-a-blueprint.md)
- [Build and edit in the Layout view](https://github.com/abucnasty/clock-generator/blob/HEAD/docs/user/build-in-the-layout-view.md)
- [Parts of a clock blueprint](https://github.com/abucnasty/clock-generator/blob/HEAD/docs/user/clock-blueprint-parts.md)
