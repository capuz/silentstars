---
repo: "brunopinto900/spacecraft-adcs"
name: "spacecraft-adcs"
description: "Python simulation of CubeSat attitude control using pyramid-configured reaction wheels. Features quaternion-based cascaded controller, wheel saturation logic, fault tolerance, and real-time 3D animation. Modular architecture for easy customization and learning."
readmeQualityOk: true
url: "https://github.com/brunopinto900/spacecraft-adcs"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["aerospace", "attitude-control", "cubesat", "python", "spacecraft", "reaction-wheels"]
stars: 16
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-12-30T09:58:41Z"
lastCommitAt: "2026-12-29T13:42:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 61
maintainers: ["brunopinto900"]
openGraphImageUrl: "https://opengraph.githubassets.com/fed79c00ee1b529a39ca983b3c13e72e3973f73f45b4e837d43bf57d749ae06d/brunopinto900/spacecraft-adcs"
---

# Spacecraft ADCS: MEKF, Fault Detection and Reaction-Wheel Control

 

A closed-loop spacecraft Attitude Determination and Control System in simulation. A Multiplicative Extended Kalman Filter (MEKF) estimates attitude from gyro and vector-sensor measurements, a PD controller turns the attitude error into a torque command, and a 4-wheel reaction-wheel pyramid delivers the torque on a 350 km LEO orbit. Failure scenarios are modeled after anomalies in NASA's TRMM flight report (Andrews & Bilanow).

**Report:** [REPORT.md](https://github.com/brunopinto900/spacecraft-adcs/blob/HEAD/REPORT.md) (derivations, tables and all experiments).

## Key results

**1. A sensor dropout hurts the nadir axis most.** On a nadir-pointing spacecraft, b1 is only corrected through covariance cross-terms from the b2 and b3 updates. When the Earth sensor drops out, that correction path disappears. Across 50 seeds, the b1 error has a std of 2.2° at dropout end, against 0.1° on b2 and b3, and a 1.7° spread at the end of the run.
