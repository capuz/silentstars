---
repo: "ThomasPServo/LightSpeedSwap"
name: "LightSpeedSwap"
description: "Swap between TMobile_MVNO and TMobile_Wholesale on US Mobile Light Speed on iOS"
readmeQualityOk: true
url: "https://github.com/ThomasPServo/LightSpeedSwap"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 26
forks: 6
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-10-31T22:48:57Z"
lastCommitAt: "2026-12-16T16:21:29Z"
lastReleaseAt: "2026-11-24T11:28:45Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 86
undervaluedScore: 43
maintainers: ["ThomasPServo"]
openGraphImageUrl: "https://opengraph.githubassets.com/b93a8091290aeb07e96bac34b4e5be316dcfe0f75ffcc22ec54fcc736a4c0d69/ThomasPServo/LightSpeedSwap"
---

# LightSpeedSwap

**Important note: You can switch the same eSIM back to MVNO without replacing it. What I should’ve made clearer is that revert leaves LightSpeedSwap’s SIM-specific matching rule on the phone. Even after you switch back, iOS may keep using the older settings installed by LightSpeedSwap when Apple ships a newer carrier bundle. I’ve tested switching to Wholesale and back on my iPhone. I haven’t verified which bundle wins on a real phone after an iOS or carrier settings update. If you use LightSpeedSwap, be prepared to refresh the bundle manually. After an update, run status and check both the bundle name and its version. Seeing “MVNO” or “Wholesale” alone won’t tell you whether you’re up to date.**

A compact Python CLI for switching **TMobile_MVNO_US ↔ TMobile_Wholesale_US**
on an eligible iPhone running **iOS 27 or later**. It detects the active bundle,
uses original Apple-signed files for the exact firmware, installs once, restarts
once, and verifies the selected SIM afterward.
