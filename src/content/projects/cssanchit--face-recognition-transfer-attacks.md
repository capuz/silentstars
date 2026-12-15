---
repo: "cssanchit/face-recognition-transfer-attacks"
name: "face-recognition-transfer-attacks"
description: "CNN-based face-recognition transfer attack implementations with paper references, adaptation notes, and contributor credits."
readmeQualityOk: true
url: "https://github.com/cssanchit/face-recognition-transfer-attacks"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-01T07:49:08Z"
lastCommitAt: "2026-12-15T10:07:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 76
undervaluedScore: 14
maintainers: ["cssanchit"]
openGraphImageUrl: "https://opengraph.githubassets.com/bab529f0c460c1a7ab6b102eb0431d6bc56d763061ab5c3f8b7526d2bf8ca1a7/cssanchit/face-recognition-transfer-attacks"
---

# face-recognition-transfer-attacks

A public repository of transfer-based adversarial attacks for **CNN-based face recognition / face verification**, with **FaceSM as the default objective** and vanilla available as an option.

This repository focuses on **attack code, usage instructions, paper references, and contributor attribution**. It does **not** aim to be a public benchmark leaderboard. The implementations here were adapted in a shared face-verification pipeline and are intended to help researchers and students quickly reuse, inspect, and extend transfer attacks in the face-recognition setting.

## FaceSM: the default verification objective

**FaceSM** is an objective function designed to improve the transferability of adversarial attacks on face verification systems. It combines:
