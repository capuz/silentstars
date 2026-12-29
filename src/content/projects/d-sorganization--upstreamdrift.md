---
repo: "D-sorganization/UpstreamDrift"
name: "UpstreamDrift"
description: "Biomechanical golf swing analysis across MuJoCo, Drake, Pinocchio, OpenSim, and MyoSuite, with cross-engine validation, inverse dynamics, and motion capture."
readmeQualityOk: true
url: "https://github.com/D-sorganization/UpstreamDrift"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["biomechanics", "drake", "golf", "inverse-dynamics", "motion-capture", "mujoco", "opensim", "physics-simulation", "pinocchio", "python"]
stars: 7
forks: 0
openIssues: 193
closedIssues: 6664
watchers: 0
contributors: 18
recentReleases: 1
createdAt: "2025-12-17T02:51:05Z"
lastCommitAt: "2026-12-29T07:31:55Z"
lastReleaseAt: "2026-10-11T10:09:06Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 77
maintainers: ["dieterolson", "d-sorgcodexagent[bot]", "d-sorggeminiagent[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/14fb0f6952ae2468d32270e14be24d8968ac07ef0f3aef18febeb57203fd43a5/D-sorganization/UpstreamDrift"
---

Biomechanical golf swing analysis across multiple physics engines,
  from two-degree-of-freedom pendulums to muscle-driven musculoskeletal models.

---

UpstreamDrift is a simulation and analysis platform for the golf swing. It runs
the same model definitions through several physics engines, so a result can be
checked against an independent implementation rather than taken on trust. It
covers forward and inverse dynamics, inverse kinematics, trajectory
optimization, motion-capture retargeting, and cross-engine comparison, with a
web interface and a desktop application over the top.

  MuJoCo kinematic playback of the full-body driver swing — IK playback only;
  see the <a href="evidence/matched/driver_full_mujoco_replay/README.md">evidence receipt</a>.
  Reproduce showcase clips with

- **Audience**: biomechanics researchers, robotics engineers, and golf
  instruction technologists.
- **Platform**: Windows, macOS, and Linux. Python 3.11 or 3.12.
- **Status**: actively developed. MuJoCo is the supported engine; other engines
  carry the support levels stated in [Engine Support](#engine-support).
