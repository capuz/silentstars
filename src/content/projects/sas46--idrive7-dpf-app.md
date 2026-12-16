---
repo: "sas46/idrive7_dpf_app"
name: "idrive7_dpf_app"
description: "Native DPF monitoring app for BMW iDrive 7 with live diagnostics, regeneration tracking and history."
readmeQualityOk: true
url: "https://github.com/sas46/idrive7_dpf_app"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [88]
topics: ["automotive", "bmw", "diagnostics", "diesel", "dpf", "idrive", "idrive7", "mgu", "mgu-store", "uds"]
stars: 11
forks: 5
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-19T11:52:41Z"
lastCommitAt: "2026-12-16T16:45:26Z"
lastReleaseAt: "2026-11-24T08:47:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 53
maintainers: ["sas46"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cbed5ca0f507bfb4f49afea6cbbeece2a1f2369ef70e9b0e29403d362e886d9/sas46/idrive7_dpf_app"
---

# DPF Monitor for BMW iDrive 7

**Read-only diesel particulate filter monitoring app for BMW MGU (ID7).**

A standalone app for monitoring DPF conditions directly on the iDrive display. Developed and tested on a BMW X5 G05 25d; other vehicles and DDE variants have not been validated. Feel free to open an issue to fix eventual issues.

## Features

- Overview with soot load and regeneration status.
- Live Data with recent trends and optional raw diagnostic replies.
- Regeneration history and demo mode.
- Automatically starts with MGU in background (can be disabled in settings).
- Optional KOMBI notifications via [Cluster Render](https://github.com/robertnisipeanu/idrive-apps/tree/main/native/cluster-render).
- GPU rendering through the iDrive 7 Kit.
- Optional experimental Regeneration page, disabled by default. The preview button cannot send a regeneration request.

Choose **Settings → Distance unit** just above **Temperature unit**. Kilometres are the default. Switching to miles also converts past intervals and the estimated distance to the next regeneration.
