---
repo: "berkeley-humanoids/lite_description"
name: "lite_description"
description: "URDF and MuJoCo (MJCF) descriptions for humanoid robots and other assets, plus CLI tools to regenerate them."
readmeQualityOk: true
url: "https://github.com/berkeley-humanoids/lite_description"
language: "Python"
languages: ["Python", "OpenSCAD"]
languagePcts: [73, 26]
topics: ["berkeley-humanoids"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-02T06:36:20Z"
lastCommitAt: "2026-12-14T09:38:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 48
maintainers: ["T-K-233"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6692627a40f0a40507ac8a5afac8dda07bc44cc7439040e9983d3242ed8c62d/berkeley-humanoids/lite_description"
---

# Lite Description

This repository has the robot descriptions of the Berkeley Humanoid Lite V2, an open-source humanoid with [RobStride](https://robstride.com) actuators. Each variant has a URDF, an MJCF, a xacro and meshes. A generator makes these files from the Onshape CAD, so do not edit them by hand.

## Variants

Each image shows the visual meshes (left) and the colliders (right).

| Variant | Body | DoF | Root | `ros2_control` |
|---|---|---|---|---|
| `lite` | Full body: legs, 1-DoF waist, arms, neck | 32 | `pelvis`, fixed | Model only |
| `lite_pro` | Full body: legs, 3-DoF waist, arms, neck | 34 | `pelvis`, fixed | Model only |
| `lite_biped` | V2 legs: 3-DoF hip, knee, 3-DoF ankle, and the battery chest | 14 | `pelvis`, free | RobStride, 2 CAN buses, base IMU |
| `lite_biped_alpha` | `lite_biped` with a flat debug foot | 14 | `pelvis`, free | RobStride, 2 CAN buses, base IMU |
| `lite_dummy` | V1 upper body: arms, neck | 17 | `chest`, fixed | RobStride, 2 CAN buses |
| `lite_bimanual` | V2 arms, no neck | 14 | `chest`, fixed | RobStride, 2 CAN buses |

In the MJCF, a "free" root body has a free joint, and a "fixed" root body is fixed to the world.
