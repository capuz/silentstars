---
repo: "frankarobotics/labs"
name: "labs"
description: "Learning & Acquisition of Behaviors Suite. Microservice-driven robotics data orchestration platform that coordinates actuators, sensors, and input devices in a unified pipeline."
readmeQualityOk: true
url: "https://github.com/frankarobotics/labs"
language: "Python"
languages: ["Python"]
languagePcts: [76]
stars: 45
forks: 8
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 11
recentReleases: 0
createdAt: "2026-05-28T13:47:21Z"
lastCommitAt: "2026-12-22T12:24:56Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 21
maintainers: ["peterrw-franka", "ignacio-franka", "AndreasJosefGassner"]
openGraphImageUrl: "https://opengraph.githubassets.com/5330b27be70fa651c912f61e67347bcf708bf6b808f4c78420e329ea6fb21196/frankarobotics/labs"
---

⚠️ **PROTOTYPE:** This software stack is under development and subject to breaking changes.

# LABS

**L**earning & **A**cquisition of **B**ehaviors **S**uite

See the [Changelog](https://github.com/frankarobotics/labs/blob/HEAD/CHANGELOG.md) for release details.

## Overview

Microservice-driven robotics platform that coordinates actuators, sensors, and input devices in a unified pipeline, from
collecting demonstrations to training a policy on them and running it on the robot.

### Architecture

LABS runs a set of containerized services grouped by role: input devices, sensors, actuators, and pipeline services.
Users interact with the data collection UI, which triggers data recording for the ROS 2 nodes of actuators, input
devices and sensors. A processing service saves episodes in MCAP format, allowing users to build datasets and export
them in LeRobot format v3.0. The training service fine-tunes a policy on such a dataset, on the station's GPU or on AWS
Batch, and the inference service runs the published checkpoint on the robot. Both are prototypes, driven from the same
UI.
