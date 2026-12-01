---
repo: "OpenHUTB/traffic_twin"
name: "traffic_twin"
description: "People-Vehicle Digital Twin"
originalDescription: "人车孪生"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/OpenHUTB/traffic_twin"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [57, 20]
stars: 28
forks: 21
openIssues: 21
closedIssues: 20
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2024-08-23T10:44:47Z"
lastCommitAt: "2026-12-01T11:56:59Z"
lastReleaseAt: "2025-04-13T15:27:26Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 82
undervaluedScore: 39
maintainers: ["liuao08", "codex", "donghaiwang"]
openGraphImageUrl: "https://opengraph.githubassets.com/737853132ce749ff38e2c74b50cceb309bf8e1f2e76a381f9c60213c670f6c64/OpenHUTB/traffic_twin"
---

# traffic_twin

### 1. Waypoint Control

The first part implements a traffic digital twin in the Town10 simulation scene. First, the script obtains the vehicle's driving waypoints, including the x and y coordinates in CARLA and timestamps. Then, a control algorithm is applied to the vehicle so that it follows the pre-generated trajectory to the destination.

#### Trajectory Smoothing

The core idea of the trajectory smoothing algorithm used here is to smooth the vehicle's trajectory by inserting additional points between the original waypoints. When the distance between adjacent waypoints exceeds a set minimum distance threshold, interpolated points between them are computed and added to the smoothed path. This interpolation method produces denser and more continuous waypoints, making the vehicle's trajectory smoother and more natural, which suits scenarios that require precise path tracking.

#### Control

**PID control**: Consists of three main parts: proportional control (P), integral control (I), and derivative control (D). Each part has a specific role and can regulate different aspects of the system.
