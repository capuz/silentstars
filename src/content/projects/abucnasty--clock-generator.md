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
stars: 18
forks: 2
openIssues: 43
closedIssues: 131
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2025-11-05T05:56:21Z"
lastCommitAt: "2026-12-15T16:57:31Z"
lastReleaseAt: "2026-10-12T22:06:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 74
maintainers: ["abucnasty"]
openGraphImageUrl: "https://opengraph.githubassets.com/effe09df28d798a9000889936c154966547fa571f1f84e6cb38b5931659f30ab/abucnasty/clock-generator"
---

# Factorio Clock Generator

A clock generator for Factorio builds. Describe a build (its machines, inserters, belts, chests and drills, and the
rate it should make) and the generator simulates it tick by tick, works out when each inserter has to be enabled, and
gives you a blueprint of decider combinators that clock the inserters, so the build holds exactly its setpoint with
as few inserter wakeups as it can. It lists the clocks it could make, says which hold the rate and go back to it by themselves after a
supply stop or an output blockage, and selects one.

Use it on the site: <https://clock.abucnasty.dev>. The source is at
<https://github.com/abucnasty/clock-generator>.
