---
repo: "8cheh/EAI-Lab"
name: "EAI-Lab"
description: "Embodied AI Laboratory — a Windows desktop application for robotics teaching and introductory research, providing a full-pipeline closed loop of MuJoCo physics simulation, RGB-D vision, and behavior cloning/PPO reinforcement learning."
originalDescription: "具身智能实验室 Embodied AI Laboratory — 面向机器人教学与入门科研的 Windows 桌面应用：MuJoCo 物理仿真 + RGB-D 视觉 + 行为克隆/PPO 强化学习全链路闭环"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/8cheh/EAI-Lab"
homepage: "https://github.com/8cheh/EAI-Lab/releases/latest"
language: "Python"
languages: ["Python", "GDScript"]
languagePcts: [64, 33]
topics: ["behavior-cloning", "education", "embodied-ai", "fastapi", "godot", "imitation-learning", "kinematics", "mujoco", "ppo", "pytorch"]
stars: 23
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-12-01T13:35:46Z"
lastCommitAt: "2026-12-21T14:38:35Z"
lastReleaseAt: "2026-12-01T13:41:13Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 43
maintainers: ["8cheh", "Chaos3773-ai", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ad785f5387005ffea59bb659025b78972b5765fe0398e21129c63d67b81b099/8cheh/EAI-Lab"
---

# Embodied AI Laboratory EAI-Lab

**Embodied AI Laboratory** is a desktop simulation project for robotics teaching and introductory experiments. It integrates MuJoCo physics simulation, robot control, RGB-D vision, and machine learning workflows into a local application, suitable for exploring the basic workflow of robotics software.

The project consists of a **Godot 4 client** and a **Python backend**. The backend advances the simulation through MuJoCo and provides HTTP/WebSocket interfaces; the client handles the 3D scene and interaction. Running the project does not require a real robot or cloud service.

> **Project status:** Currently mainly targets Windows 10/11. It is a teaching and simulation project, not a hardware controller. Real robot deployment, sim-to-real transfer, and non-Windows platforms have not been verified. The results of behavior cloning and reinforcement learning depend on the data and training configuration, and there is no guarantee that a policy can complete arbitrary tasks.

## Project Preview

| 3D Lab and Control | RGB-D Vision |
| --- | --- |
|  |  |
| Training and Playback | Python IDE |
|  |  |
