---
repo: "MalzaharGeng/RM27_drone_sim"
name: "RM27_drone_sim"
description: "RM27 Drone Navigation Simulation: PX4 SITL + Gazebo Jetty + RMUC 2027 Arena + A* Obstacle-Avoidance Waypoints"
originalDescription: "RM27 无人机导航仿真：PX4 SITL + Gazebo Jetty + RMUC 2027 场地 + A* 避障航点"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/MalzaharGeng/RM27_drone_sim"
language: "C++"
languages: ["C++", "C"]
languagePcts: [46, 36]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-04T13:32:59Z"
lastCommitAt: "2026-12-08T13:41:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 44
maintainers: ["MalzaharGeng"]
openGraphImageUrl: "https://opengraph.githubassets.com/adf84a7a23f6e30c43b2e4a70c77d522a479e3b28106983e41f6d50f5c14722f/MalzaharGeng/RM27_drone_sim"
---

# RM27 Drone Navigation Simulation

This project validates Harrier's visual-inertial localization, Offboard route control, and autonomous landing in the RMUC arena in Gazebo. The one-way baseline covers **takeoff from the H pad → VIO initialization → hovering in front of the board → planned landing and propeller stop**. f04 passed two complete runs under the same ToF configuration, covering propeller stop in front of the board, go-around on the same map, turning around, returning, and precision landing on the H pad.
