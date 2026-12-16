---
repo: "sturimcode/eufy-sync"
name: "eufy-sync"
description: "Sync Eufy smart scale body composition to Garmin Connect and current weight to Strava and Zwift (experimental)."
readmeQualityOk: true
url: "https://github.com/sturimcode/eufy-sync"
homepage: "https://pypi.org/project/eufy-sync/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["body-composition", "cli", "eufy", "fitness", "garmin", "garmin-connect", "macos", "python", "smart-scale", "strava"]
stars: 16
forks: 3
openIssues: 1
closedIssues: 7
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-04-02T15:59:36Z"
lastCommitAt: "2026-12-16T16:20:20Z"
lastReleaseAt: "2026-06-21T18:12:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 93
undervaluedScore: 35
maintainers: ["sturimcode", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/72eabd84727d16e28d58e6c92f947b032a7ee13337ca16cebbce012c78d42f1f/sturimcode/eufy-sync"
fundingLinks: ["KO_FI:https://ko-fi.com/sturim"]
---

# eufy-sync

Syncs body composition from a Eufy smart scale to Garmin Connect, plus current weight to Strava and Zwift.

> macOS, Windows, and headless Linux. Needs Python 3.12+ and a terminal.

## What syncs

| Target | What syncs |
|--------|------------|
| Garmin Connect | Weight, BMI, body fat, skeletal muscle mass when available, bone mass, hydration, BMR, visceral fat, and metabolic age |
| Strava | Current weight |
| Zwift (experimental, opt-in) | Current weight, verified after saving |

Starting in 1.15.5, eufy-sync sends skeletal muscle mass to Garmin Connect only when Eufy returns it. After you upgrade, the value in your Garmin Connect chart may drop or disappear because older uploads used total muscle mass and some scales do not return skeletal muscle mass. The upgrade leaves older uploads as they are.

eufy-sync syncs one Eufy profile per installation. If several people share one Eufy scale and need separate Garmin Connect accounts, use [HomeVitals](https://github.com/smithbuilt/homevitals), Christopher's independently maintained fork.

## Install

You need a Eufy scale with cloud sync and an account with at least one target: Garmin Connect, Strava, or Zwift.
