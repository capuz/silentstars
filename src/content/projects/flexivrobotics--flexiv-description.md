---
repo: "flexivrobotics/flexiv_description"
name: "flexiv_description"
description: "URDF description for Flexiv robots"
readmeQualityOk: true
url: "https://github.com/flexivrobotics/flexiv_description"
language: "Python"
languages: ["Python"]
languagePcts: [86]
stars: 11
forks: 3
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-11-20T04:27:50Z"
lastCommitAt: "2026-12-04T04:36:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 40
maintainers: ["munseng-flexiv"]
openGraphImageUrl: "https://opengraph.githubassets.com/cffc6ed7591f354d4e2a4f30ec6eaa8aff67c1b558070ba503434cc2add51639/flexivrobotics/flexiv_description"
---

# flexiv_description

URDF description for Flexiv robots.

## URDF Creation

The URDF files for Flexiv robots can be generated from xacro files using the provided script. This script runs inside a Docker container to ensure a consistent environment.

### Supported robot types

The same `robot_type` values are used by both URDF creation and visualization.
[config/robot_types.yaml](https://github.com/flexivrobotics/flexiv_description/blob/HEAD/config/robot_types.yaml) is the single source of truth
and is read by both `scripts/create_urdf.py` and `launch/view_flexiv.launch.py`.

**Single arm on a mount** — one `robot_sn`, pose from `config/single_robot_mounting.yaml`:

- `Enlight-L`
- `Rizon4`
- `Rizon4s`
- `Rizon4M`
- `Rizon4R`
- `Rizon10`
- `Rizon10s`
- `Rizon10R`

`Rizon4R` is mirrored `Rizon4` kinematics and is the default right arm of a pair.
`Rizon10R` is mirrored `Rizon10` kinematics and is the default right arm of an `AICO2-10` pair.
