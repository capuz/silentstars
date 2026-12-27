---
repo: "ch-zzzy/Superb-Input-Precision"
name: "Superb-Input-Precision"
description: "pls download today 🥹"
readmeQualityOk: true
url: "https://github.com/ch-zzzy/Superb-Input-Precision"
homepage: "https://geode-sdk.org/mods/chizz.superb-input-precision"
language: "C++"
languages: ["C++"]
languagePcts: [99]
topics: ["geode-sdk", "geometry-dash"]
stars: 21
forks: 5
openIssues: 0
closedIssues: 25
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-04-06T01:02:20Z"
lastCommitAt: "2026-12-27T16:46:02Z"
lastReleaseAt: "2026-08-29T17:22:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 49
maintainers: ["ch-zzzy"]
openGraphImageUrl: "https://opengraph.githubassets.com/e770101d80be6dddc7014c4d337d08e02610177bb6ac4f069b05d8d020443212/ch-zzzy/Superb-Input-Precision"
discussionCount: 1
---

# Superb Input Precision

## What does it do?

Superb Input Precision lets your inputs register at a higher precision than vanilla's discrete ticks, while staying as close to vanilla physics as possible. Vanilla normally processes queued inputs for the tick all at once. This mod tracks where in the tick they should be, so your clicks land when you actually want them to.

## Why did I make this mod?

Click Between Steps and Click Between Frames both use a method called **tick splitting** to achieve subtick inputs. When an input lands between two ticks, the tick gets split into two or more smaller subticks that run independently.
(Click Between *Steps* is slightly different as it allows no more than one split right in the middle. When referring to "vanilla" in the examples below, it is assumed that Click Between Steps is disabled.)

The problem is that tick splitting doesn't reproduce vanilla physics exactly for gravity based modes. For example, a cube at 1x speed falling under gravity at 240 TPS:

- dt (GD's own time scale, not seconds): `54 / 240 = 0.225`
- Gravity per tick: `0.958199 * 0.225 = 0.215594775` yvels/tick
- Starting velocity: `0` yvels
