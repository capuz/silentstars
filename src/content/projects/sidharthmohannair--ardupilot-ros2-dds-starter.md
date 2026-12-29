---
repo: "sidharthmohannair/ardupilot-ros2-dds-starter"
name: "ardupilot-ros2-dds-starter"
description: "ArduPilot + ROS 2 Humble and Jazzy over native DDS, without MAVROS. Docker setup with SITL, micro-ROS agent, telemetry and drone takeoff in Python. Part of SimToFly."
readmeQualityOk: true
url: "https://github.com/sidharthmohannair/ardupilot-ros2-dds-starter"
homepage: "https://youtu.be/EuRZ5zRtqCY"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [62, 22]
topics: ["ardupilot", "autonomous-vehicles", "dds", "docker", "drone", "robotics", "ros2", "ros2-humble", "sitl", "tutorial"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-01-01T14:42:19Z"
lastCommitAt: "2026-12-29T13:50:13Z"
lastReleaseAt: "2026-12-25T19:27:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 49
maintainers: ["sidharthmohannair"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a767ca65a5bb9e5c9de8058bfc9123d63954b160703badc4b61f40b1c13f8bc/sidharthmohannair/ardupilot-ros2-dds-starter"
---

# ArduPilot ROS 2 DDS Starter with Docker

**Works with ROS 2 Humble and ROS 2 Jazzy.**

Fly a simulated ArduPilot drone from ROS 2, without MAVROS. Everything runs in Docker.

Version 0.3.0 (2026-12-27). Part of the SimToFly series.

ArduPilot has a DDS client built in. The micro-ROS agent connects it to ROS 2, so the
drone appears as normal ROS 2 topics and services under `/ap`.

## Videos

| ROS 2 Jazzy: 3 mistakes to avoid (3 min 20 s) | ROS 2 Humble: first takeoff (2 min 18 s) |
|---|---|
| [](https://youtu.be/l3JTQhmJG9Y) | [](https://youtu.be/EuRZ5zRtqCY) |
| Setup, flying with plain `ros2` commands, QoS, pre-arm check, `frame_id`, and a square flight on the map | Setup, telemetry and takeoff. Recorded with version 0.1.0, the commands are the same |

Telemetry (top) and the takeoff node (bottom), with the simulated drone hovering at 10 m.

## Quick start

You need Linux and Docker. ROS 2 and ArduPilot are not installed on your computer, so you
can use either version without changing your Ubuntu. Choose one:

| | ROS 2 Humble | ROS 2 Jazzy |
|---|---|---|
| Supported until | May 2027 | May 2029 |
| Choose it if | Your project uses Humble | You start a new project |
