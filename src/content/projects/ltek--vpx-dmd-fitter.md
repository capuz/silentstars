---
repo: "Ltek/vpx-dmd-fitter"
name: "vpx-dmd-fitter"
description: "Auto-Fix all your DMD / FullDMD displays, all at once, in seconds. Manual adjust if you want too!"
readmeQualityOk: true
url: "https://github.com/Ltek/vpx-dmd-fitter"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-24T18:34:20Z"
lastCommitAt: "2026-12-27T15:20:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 23
maintainers: ["Ltek"]
openGraphImageUrl: "https://opengraph.githubassets.com/054e9d8f5e206aa0f401893dc8b9944067a5a5b95d3e94c805a01c93339a08f4/Ltek/vpx-dmd-fitter"
---

A companion to the <a href="https://github.com/Ltek/vpx-migration-wizard">VPX Migration Wizard</a> and the <a href="https://github.com/Ltek/vpx-medialoop">MediaLoop</a> plugin.

---

## Why

FullDMD videos and images are all different: each draws its own dark box, in its own place and size, for the DMD. A position carried over from 10.8's `DmdDevice.ini` is only right when the screen and the media match what you had then, and many do not. The fitter assumes nothing about size or place. It measures each table's own `(ScoreView)` media and works out where the DMD goes.
