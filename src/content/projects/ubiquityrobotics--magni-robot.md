---
repo: "UbiquityRobotics/magni_robot"
name: "magni_robot"
description: "Official ROS 2 & ROS 1 robot descriptions, hardware bringup, and Gazebo simulation for Ubiquity robot platforms."
readmeQualityOk: true
url: "https://github.com/UbiquityRobotics/magni_robot"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["robot", "ros", "magni", "ros2", "ros2-jazzy"]
stars: 50
forks: 36
openIssues: 20
closedIssues: 104
watchers: 15
contributors: 36
recentReleases: 3
createdAt: "2015-08-09T06:13:16Z"
lastCommitAt: "2026-12-29T13:52:18Z"
lastReleaseAt: "2026-11-21T21:14:40Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 88
undervaluedScore: 45
maintainers: ["michael545"]
openGraphImageUrl: "https://opengraph.githubassets.com/41d5fa74512d800cd94cbd5ae4b52e880a2f062651c6d0c1cda840cee88e4e06/UbiquityRobotics/magni_robot"
---

# Ubiquity Robotics `magni_robot` (ROS 2 Jazzy)

Minimal 2-package repository providing the single source of truth for Magni robot geometry, TF frames, sensor extrinsics, and Gazebo Harmonic simulation.

> Physical robot hardware bringup, `/etc/ubiquity/robot.yaml`, and systemd services live in [`UbiquityRobotics/robot_bringup`](https://github.com/UbiquityRobotics/robot_bringup).

## Packages

| Package | Role | Deployed To |
| :--- | :--- | :--- |
| **`magni_description`** | Flat, self-contained URDF/Xacro variants (`gen_6_mini`, `gen_6_midi`, `gen_6_microtractor`, `gen_5_silver`), thin sensor/extrinsics macros, stock extrinsics YAMLs, meshes, RViz display launcher, and contract tests. Zero GUI or Gazebo runtime dependencies. | Production robots (`ros-jazzy-magni-description_*_all.deb`) and desktops |
| **`magni_gazebo`** | Gazebo Harmonic (`gz-sim`) simulation launcher, worlds, `ros_gz_bridge` config, `diff_drive_controller` configs, and ArUco fiducial world assets. | Desktop / CI simulation only |
