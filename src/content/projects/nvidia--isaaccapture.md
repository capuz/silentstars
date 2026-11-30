---
repo: "NVIDIA/IsaacCapture"
name: "IsaacCapture"
description: "Shared capture infrastructure for teleoperation and egocentric data."
readmeQualityOk: true
url: "https://github.com/NVIDIA/IsaacCapture"
homepage: "https://nvidia.github.io/IsaacCapture/"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [62, 34]
stars: 453
forks: 114
openIssues: 124
closedIssues: 114
watchers: 3
contributors: 62
recentReleases: 1
createdAt: "2025-11-07T22:55:44Z"
lastCommitAt: "2026-11-30T19:32:48Z"
lastReleaseAt: "2026-09-17T18:21:26Z"
status: "thriving"
tags: []
healthScore: 88
undervaluedScore: 36
maintainers: ["gareth-morgan-nv", "ivany-nv", "aristarkhovNV"]
openGraphImageUrl: "https://opengraph.githubassets.com/d87b24caaf9577673780eb76a8589b80b948b20c10512e9117b7bcd9a739e974/NVIDIA/IsaacCapture"
discussionCount: 2
---

# NVIDIA Isaac Capture

**Shared capture infrastructure for teleoperation and egocentric data.**

---

## Overview

**Isaac Capture** provides shared infrastructure for collecting human and robot demonstration data.
It brings together two components:

- **Isaac Teleop** supports robot-in-the-loop capture through teleoperation, including Teleop Session and Remote Assist.
- **Ego Pipeline** supports human and egocentric data capture through Ego Capture and Ego Post Processing.

Both components use a shared core of device plugins, retargeters, and data utilities for recording,
replaying, and converting data. Isaac Teleop remains a component of Isaac Capture, with its existing
functionality preserved.

## Key Features

- Unified stack for sim & real teleoperation
- Standardized device interface
- Flexible retargeting framework
