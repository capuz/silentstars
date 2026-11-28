---
repo: "darshmenon/pickplace-rl-mobile-manipulator"
name: "pickplace-rl-mobile-manipulator"
description: "Mobile manipulator pick-and-place — UR3 arm on a diff-drive base, learned with TQC RL, a whole-body controller baseline and BC/DAgger in Gazebo/ROS2 and MuJoCo"
readmeQualityOk: true
url: "https://github.com/darshmenon/pickplace-rl-mobile-manipulator"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [69, 26]
topics: ["mobile-robots", "pick-and-place", "reinforcement-learning", "robotic-arm", "ros2", "rviz", "domain-randomization", "gymnasium", "robot-perception", "sim-to-real"]
stars: 32
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2025-08-31T10:39:41Z"
lastCommitAt: "2026-11-28T12:09:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 51
maintainers: ["darshmenon"]
openGraphImageUrl: "https://opengraph.githubassets.com/e000bdb85ea49a8c3afc486787322d06850d46365b2b3fb57a928cd965c15101/darshmenon/pickplace-rl-mobile-manipulator"
---

# ARES: Autonomous Robotic End-to-End System — UR3 Mobile Pick & Place via RL

> **Platform:** ROS2 Humble · Gazebo Harmonic · MuJoCo · Ubuntu 22.04 · CUDA

A mobile manipulator that learns pick-and-place with **RL + a scripted pre-grasp routine**, plus a classical **whole-body controller (WBC)** that serves as a baseline and as a demonstrator for imitation. A differential-drive base carries a 6-DOF UR3 arm with a Robotiq 2F-85 gripper. **TQC** (Truncated Quantile Critics) is trained with dense reward shaping through a Gazebo/ROS2 training path (`train_rl.py`), but the one evaluation saved with that run (`rl_models/evaluations.npz`, 785k steps) has mean reward -2391 and success 0.0, so no Gazebo-trained result is shown here. The same robot runs in MuJoCo, where the TQC clone and the DAgger policy are trained and evaluated (behaviour cloning, DAgger and residual RL, simulation only); a Gazebo transfer of those policies has not been shown.
