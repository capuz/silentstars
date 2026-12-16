---
repo: "Jianghanxiao/PixelCodePolicy"
name: "PixelCodePolicy"
description: "Pixel Code Policy: Discovering Simple Visuomotor Programs from Demonstrations"
readmeQualityOk: true
url: "https://github.com/Jianghanxiao/PixelCodePolicy"
homepage: "https://jianghanxiao.github.io/pixel-code-policy/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 89
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-02T14:14:10Z"
lastCommitAt: "2026-12-16T04:47:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 11
maintainers: ["Jianghanxiao"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f81ed57217be4f36bc4a62c0608faaaa14b68093fe24ef0a96400d95903d592/Jianghanxiao/PixelCodePolicy"
---

https://github.com/user-attachments/assets/09ac9fc2-1d8f-492d-9a87-0f3cc5d27369

## Why Pixel Code Policy

> **Tip**
>
> A coding agent reads the demonstrations of a task and writes the entire visuomotor policy as code. No training
> code, no task-specific instruction, no hidden tricks: **one task-agnostic prompt, your demonstrations, three
> parallel runs.** The resulting policies run without any neural network.

## News

- **[2026-12]** 🏁 **Pixel Code Policy on drone racing.** A quadrotor races through four gates on the Level 2 track of the TUM [drone racing benchmark](https://github.com/learnsyslab/lsy_drone_racing) (Crazyflow simulator) from its onboard RGB camera alone: no position, velocity, IMU or gate positions. The policy is written entirely as code by a coding agent, from 50 demonstrations of an RL racing policy; every 20 ms it reads one 320×240 image and sends roll, pitch, yaw and thrust. On 100 unseen random layouts (gates moved by up to 15 cm and turned by up to 11°) it finishes 94 laps, with a mean lap of 5.88 s, under 8 ms per call on one CPU core and no neural network at inference time. In simulation.
