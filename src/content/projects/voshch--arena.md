---
repo: "voshch/Arena"
name: "Arena"
description: "Arena-Rosnav: ROS 2 platform for social robot navigation research and benchmarking in Gazebo, Isaac Sim, MuJoCo and flatsim"
readmeQualityOk: true
url: "https://github.com/voshch/Arena"
homepage: "https://arena-rosnav.org"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["benchmarking", "gazebo", "isaac-sim", "mujoco", "reinforcement-learning", "robot-navigation", "robotics", "ros2", "simulation", "social-navigation"]
stars: 15
forks: 37
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 20
recentReleases: 0
createdAt: "2025-10-30T21:47:56Z"
lastCommitAt: "2026-12-24T10:20:30Z"
lastReleaseAt: "2026-03-25T17:40:19Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 99
undervaluedScore: 85
maintainers: ["voshch", "NelsonHecker"]
openGraphImageUrl: "https://opengraph.githubassets.com/0288c4bb74c8c393ee6d4e1ac70f8d1f75e1bc12c539e0109f4189e82d8f2dea/voshch/Arena"
---

# Arena-Rosnav

A modular ROS 2 (Jazzy) platform for researching and benchmarking autonomous robot navigation in 2D and 3D simulated environments. It supports classical planners (Nav2), deep-RL planners ([rosnav_rl](https://github.com/Arena-Rosnav/rosnav-rl)), and a variety of simulators (Gazebo, Isaac Sim, MuJoCo, flatsim).

Read [CONTRIBUTING.md](https://github.com/voshch/Arena/blob/HEAD/CONTRIBUTING.md) before you open a pull request.

---

## Installation

Prerequisites: [Docker](https://docs.docker.com/engine/install/) or [Podman](https://podman.io/docs/installation) installation with [nvidia-container-toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) for GPU support. With Docker, the current user must be in group `docker`. With Podman, install the `podman-docker` alias package and enable the API socket (`systemctl --user enable --now podman.socket`, or `sudo systemctl enable --now podman.socket` when rootful), and for GPU support generate the CDI spec once with `sudo nvidia-ctk cdi generate --output=/etc/cdi/nvidia.yaml`.
Afterwards, run the following commands to install Arena:
