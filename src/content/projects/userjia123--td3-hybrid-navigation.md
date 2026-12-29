---
repo: "userjia123/td3-hybrid-navigation"
name: "td3-hybrid-navigation"
description: "Mobile robot hybrid navigation based on ROS Noetic and Gazebo, combining global path tracking with TD3 LiDAR obstacle avoidance, providing TEB comparison, training scripts, and historical experiment data."
originalDescription: "基于 ROS Noetic 与 Gazebo 的移动机器人混合导航，融合全局路径跟踪与 TD3 激光避障，提供 TEB 对照、训练脚本和历史实验数据。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/userjia123/td3-hybrid-navigation"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [37, 30]
topics: ["deep-reinforcement-learning", "gazebo", "lidar", "mobile-robot", "obstacle-avoidance", "path-tracking", "pytorch", "reinforcement-learning", "robot-navigation", "robotics"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-22T02:29:26Z"
lastCommitAt: "2026-12-29T15:45:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 13
maintainers: ["userjia123"]
openGraphImageUrl: "https://opengraph.githubassets.com/77d1bd83eecf1912c61b9847ab455f9d50c0d0c79a3b73735b676427ed6019e1/userjia123/td3-hybrid-navigation"
---

# TD3 Hybrid Navigation

**How can a robot detour around a new obstacle without losing the route it was following?** This ROS Noetic workspace uses the global path twice. It guides normal driving and supplies a temporary goal beyond a blockage. A TD3 policy steers toward that goal using 2D LiDAR and odometry. The geometric tracker resumes from the selected path index once the robot gets close enough.

[Controller](https://github.com/userjia123/td3-hybrid-navigation/blob/HEAD/src/drl_navigator/src/navigation_controller.cpp) · [TD3 training](https://github.com/userjia123/td3-hybrid-navigation/blob/HEAD/src/TD3/train_td3.py) · [Run in Gazebo](#run-in-gazebo) · [Historical data](https://github.com/userjia123/td3-hybrid-navigation/blob/HEAD/experiments/legacy/README.md) · [Chinese guide](https://github.com/userjia123/td3-hybrid-navigation/blob/HEAD/docs/guide-zh.md)
