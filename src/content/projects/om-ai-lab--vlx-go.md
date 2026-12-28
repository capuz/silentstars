---
repo: "om-ai-lab/VLX-Go"
name: "VLX-Go"
description: "VLX-Go is a lightweight vision-language waypoint planner that enables robots to perceive their surroundings, track targets, and navigate the physical world in real time."
readmeQualityOk: true
url: "https://github.com/om-ai-lab/VLX-Go"
homepage: "https://platform.om-ai.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["embodied-agent", "embodied-ai", "embodied-navigation", "vision-language-navigation", "visual-tracking"]
stars: 176
forks: 5
openIssues: 3
closedIssues: 2
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-06-26T10:06:59Z"
lastCommitAt: "2026-12-28T07:58:27Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 9
maintainers: ["XeonHis"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce8aece054e5e84d765579594672c68b36da991f7e61e2c61ca9c1556a0be484/om-ai-lab/VLX-Go"
---

English | <a href="README_zh.md">Chinese</a>

        src="https://img.shields.io/badge/VLX_Go-Paper-blue?logo=arxiv" 
    />

https://github.com/user-attachments/assets/112a5a86-847b-4968-8469-c022bb20f75d

## Overview

VLX-Go is a lightweight vision-language waypoint planner for embodied navigation. Given recent monocular frames, the current observation, and a natural-language instruction, it predicts short-horizon local waypoints that can be executed by a downstream controller in simulation or on a robot.

Rather than relying on a general-purpose VLM to describe the scene or produce text-only actions, VLX-Go maps the visual-language state directly to a compact waypoint interface. This repository focuses on target following, local navigation, dynamic obstacle avoidance, and closed-loop evaluation.

VLX-Go builds on the technical direction of [OmTrackVLA](https://github.com/om-ai-lab/OmTrackVLA) and extends it toward lightweight waypoint prediction and closed-loop navigation research.

> **Tip**
>
>
> **🚀 Try [VLX](https://om-agent.com/)** here and explore how it enables machine to perceive, reason, and act in real time.
