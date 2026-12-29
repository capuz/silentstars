---
repo: "smokin-salmon/smoked-salmon"
name: "smoked-salmon"
description: "Tasty code, lightly smoked for extra flavor. No fishy business"
readmeQualityOk: true
url: "https://github.com/smokin-salmon/smoked-salmon"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 288
forks: 79
openIssues: 44
closedIssues: 410
watchers: 2
contributors: 51
recentReleases: 0
createdAt: "2025-03-29T14:12:50Z"
lastCommitAt: "2026-12-29T00:16:04Z"
lastReleaseAt: "2025-04-04T09:26:13Z"
status: "thriving"
tags: []
healthScore: 98
undervaluedScore: 40
maintainers: ["redusys", "dependabot[bot]", "statelycurmudgeon"]
openGraphImageUrl: "https://opengraph.githubassets.com/59a7f2a1ea95a421f5ed3e001b0dc00dc0b7f844a721736ed530f40530e04090/smokin-salmon/smoked-salmon"
---

# 🐟 smoked-salmon  

A simple tool to take the work out of uploading on Gazelle-based trackers. It generates spectrals, gathers metadata, allows re-tagging/renaming files, and automates the upload process.

## 🌟 Features  

- **Interactive Uploading** – Supports **multiple trackers** (RED / OPS / DIC).
- **Log Checking** – Calculates log scores, verifies log checksum integrity, and validates log-to-FLAC file matching.
- **Upconvert Detection** – Checks 24-bit flac files for potential upconverts.
- **MQA Detection** – Checks files for common MQA markers.
- **Duplicate Upload Detection** – Prevents redundant uploads.  
- **Do-Not-Upload Lists** – salmon ships a copy of RED's and OPS's Do-Not-Upload lists (fakes, unreleased albums, bootlegs, some whole discographies and labels; some entries only for one media, such as WEB), and never uploads a listed release to that tracker, with or without `-yyy`: it says which entry matched and why, and the run goes on to the other trackers. A legitimate copy needs that tracker's staff approval first. The maintainers update the lists with salmon's releases; `cross-upload` checks the target's list too.
