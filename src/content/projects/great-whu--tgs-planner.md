---
repo: "GREAT-WHU/TGS-Planner"
name: "TGS-Planner"
description: "Trajectory-guided surface mapping and planning for ground robot navigation in multi-level environments, with online traversability estimation and native support for ROS 1 and ROS 2."
readmeQualityOk: true
url: "https://github.com/GREAT-WHU/TGS-Planner"
language: "C++"
languages: ["C++"]
languagePcts: [84]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-16T13:24:31Z"
lastCommitAt: "2026-12-21T11:01:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 19
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/7bcb524e68bb05562329f8441768f6e87f52ea4225d7b955a24b0f9a2af5dced/GREAT-WHU/TGS-Planner"
---

# TGS-Planner

**Trajectory-Guided Surface Mapping and Planning for Ground Robot Navigation in Multi-Level Environments**

**Xin Li**, **Xinlian Deng**, **Xingxing Li**, **Xiao Sun\***, and **Yuxuan Zhou**

*School of Geodesy and Geomatics, Wuhan University, Wuhan 430070, China*  
\*Corresponding Author: `sunxiao@whu.edu.cn`

**`main` · Full development tree** &nbsp;|&nbsp; [`ros1` · Noetic](https://github.com/GREAT-WHU/TGS-Planner/tree/ros1) &nbsp;|&nbsp; [`ros2` · Humble and Jazzy](https://github.com/GREAT-WHU/TGS-Planner/tree/ros2)

**TGS-Planner** uses the recorded sensor trajectory to separate overlapping floors in a 3D point cloud.
It plans routes over stairs and ramps, checking support under the robot’s footprint and clearance from drop-offs.
Live LiDAR scans help distinguish mapped steps from new low obstacles and reveal gaps where the map shows solid ground.
