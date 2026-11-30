---
repo: "UNF-Robotics/docker-ros2-jazzy-gz-rviz2"
name: "docker-ros2-jazzy-gz-rviz2"
description: "Docker ROS 2 Jazzy graphical development environment with Gazebo and RViz2"
readmeQualityOk: true
url: "https://github.com/UNF-Robotics/docker-ros2-jazzy-gz-rviz2"
language: "Dockerfile"
languages: ["Dockerfile"]
languagePcts: [100]
stars: 8
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-07-01T18:39:49Z"
lastCommitAt: "2026-11-30T15:06:57Z"
status: "thriving"
tags: []
healthScore: 65
undervaluedScore: 46
maintainers: ["wltjr"]
openGraphImageUrl: "https://opengraph.githubassets.com/c232f58aae4c956724f41f1495c611d65a95cfa4b2200fc7ac89a8ecae74139a/UNF-Robotics/docker-ros2-jazzy-gz-rviz2"
---

# docker-ros2-jazzy-gz-rviz2

Docker image with ROS 2 Jazzy Development Environment with Gazebo and RViz2
for various robotics purposes at UNF, club, research, and development.
This container contains the initial graphic environment to build and run ROS 2
simulations using Gazebo and RViz2.

[Docker Hub Tags](https://hub.docker.com/r/unfrobotics/docker-ros2-jazzy-gz-rviz2/tags) - Latest v9

## Docker Pull Command

```bash
docker pull unfrobotics/docker-ros2-jazzy-gz-rviz2:latest
```

## enable X11 ssh forwarding

Enable in sshd and restart

```bash
sudo nano /etc/ssh/sshd_config

X11Forwarding yes
```

Enable X server access

```bash
sudo xhost +local:docker
sudo xhost +
```

## Development Environment Usage

Inside the container, there is an initial folder `/opt/ros_ws/src`
that is intended for use for to build ROS packages. ROS package sources can
either be downloaded into the container, or local mount, to allow for
development using a local IDE.
