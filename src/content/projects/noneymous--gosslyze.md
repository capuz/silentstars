---
repo: "noneymous/GoSslyze"
name: "GoSslyze"
description: "Go wrapper for the SSLyze security scanning tool"
readmeQualityOk: true
url: "https://github.com/noneymous/GoSslyze"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 5
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 7
recentReleases: 1
createdAt: "2020-03-20T09:30:07Z"
lastCommitAt: "2026-12-11T19:53:13Z"
lastReleaseAt: "2026-12-11T19:53:56Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 65
undervaluedScore: 53
maintainers: ["noneymous", "RayenManai"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c908746c7d8f8b8881cf40e3b2872e21326b1db81f05b1d1395ed3d62d71f77/noneymous/GoSslyze"
---

# GoSslyze

GoSslyze runs SSLyze 7.0.x and exposes the findings as Go values. It requires Go 1.20 or newer.

Use the frozen SSLyze executable on Windows. For the Python package, use a Python 3.11 or newer interpreter with
`pip install sslyze==7.0.1`.

## Run a full HTTPS scan

This example enables every scan check for a local HTTPS service on port 443.
