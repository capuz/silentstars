---
repo: "Lecrapouille/Robotik"
name: "Robotik"
description: "[lib & app][WIP, API in evolution] A general and consistent C++ robot stack with its simulation, scenario oriented and graphical ecosystem"
readmeQualityOk: true
url: "https://github.com/Lecrapouille/Robotik"
language: "C++"
languages: ["C++"]
languagePcts: [97]
topics: ["behavior-tree", "mujoco", "pddl", "planner", "prolog", "robot", "robotic-arm", "robotics", "robotics-simulation", "robots"]
stars: 10
forks: 0
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-02-20T18:01:57Z"
lastCommitAt: "2026-12-26T20:36:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 64
maintainers: ["Lecrapouille", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/936216166/3e88544c-ce73-4721-859c-995a46d82508"
---

# 🤖 RobotIK

**RobotIK unifies a robot's software stack in one C++ library, spanning motor control up to language models. Write the mission once; scenarios take care of the rest: 3D preview, continuous integration, reinforcement learning, third-party simulators, and the real robot.**

> **Warning**
>
> The browser version has no MicroDuck, no humanoid robot (HumanoidWalk) and no language models (LLM). For these, use the [Linux desktop version](https://github.com/Lecrapouille/Robotik/blob/HEAD/doc/tutorials/01-getting-started.md).

RobotIK covers the software of a robot in layers that work alone:

| Layer | What it does |
|-------|--------------|
| 🔌 Hardware abstraction (HAL) | one interface for a simulated or a real robot: joint commands in, measures out |
| ⏱️ Real-time robot | joints, sensors, kinematics, trajectories; no allocation, lock or exception in the control loop |
| 🧭 Autonomy | skills with shared resources, beliefs, behavior trees, PDDL planning with replanning |
| 💬 Dialog | a language model turns a request into a checked goal; it never drives the motors |
| 🎬 Scenarios | worlds, faults, assertions, experiments, reports: the mission becomes a test |
