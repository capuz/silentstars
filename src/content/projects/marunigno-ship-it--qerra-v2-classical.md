---
repo: "marunigno-ship-it/QERRA-v2-classical"
name: "QERRA-v2-classical"
description: "Deterministic supervisory velocity gate & reflex companion for autonomous mobile robots in ROS 2 Jazzy. Enforces dynamic stopping envelopes, fail-closed recovery, and hash-chained flight logging, with layered ethical deliberation research."
readmeQualityOk: true
url: "https://github.com/marunigno-ship-it/QERRA-v2-classical"
homepage: "https://index.ros.org/p/qerra_core/#jazzy"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["aisafety", "behavior-trees", "ethics", "explainable-ai", "python", "robotics", "ros2", "amr", "runtime-assurance", "ros2-jazzy"]
stars: 5
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-04-10T13:11:14Z"
lastCommitAt: "2026-12-26T10:30:21Z"
lastReleaseAt: "2026-06-26T08:02:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 57
maintainers: ["marunigno-ship-it"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b47dbf543eef1d3918dd655ebfd5545e40a89b3a8da483132ce690054c63c59/marunigno-ship-it/QERRA-v2-classical"
discussionCount: 7
---

# QERRA-v2 Classical

**A small deterministic gate between a robot's planner and its wheels, with an audit log you can replay.**  
ROS 2 Jazzy, Python, Apache-2.0. Simulation, mock hardware and CI evidence only.

QERRA is a supervisory gate for differential-drive mobile robots. It sits between whatever decides where the robot should go (Nav2, a behavior tree, teleop, a neural network, an LLM agent) and the controller that turns wheel commands into motion. Every velocity command goes through it. If the command is fine, it passes, capped at a speed limit. If something is wrong, the Gate outputs zero and stays at zero until a person resets it.

The repository has two parts:

- **Part I (this half): the Supervisory Gate and the HSR reflex companion.** This is the wheel-command gate code, and it is the only thing the ROS 2 package `qerra_core` ships.
- **Part II (the end): advisory research on screening task instructions** (SEMEV-12 and QERRA-THRIVE). It has no write access to anything that moves. See the [scope notice](#scope-notice-what-the-ros-2-package-contains).
