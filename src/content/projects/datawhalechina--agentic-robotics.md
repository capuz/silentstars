---
repo: "datawhalechina/agentic-robotics"
name: "agentic-robotics"
description: "“Agentic Robot” explains how large models direct robots through tools to complete tasks, how to improve them, and how to judge whether an improvement is effective. It covers theory, simulation experiments, and real-robot practice."
originalDescription: "《机器人智能体》介绍大模型怎样通过工具指挥机器人完成任务，怎样改进，以及怎样判断改进是否有效。包括理论、仿真实验和真机实战。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/datawhalechina/agentic-robotics"
homepage: "https://datawhalechina.github.io/agentic-robotics/"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [73, 26]
topics: ["agent-harness", "agentic-robotics", "embodied-ai", "llm-agent", "recursive-self-improvement", "rsi", "tool-calling"]
stars: 34
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2026-11-22T11:05:59Z"
lastCommitAt: "2026-12-12T18:56:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 37
maintainers: ["bokang-ugent", "zhzspace", "ruyiluo"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd967e27820c5a7aa354cb72dd89265fe10bebd7e7429cab39a4651fe84d5674/datawhalechina/agentic-robotics"
---

> **Caution**
>
> Alpha closed beta. The theory section (13 chapters) is complete, and simulation experiments 1–7 have been released. The remaining experiments and real-robot practice are still being written. Omissions are inevitable, and Issues are welcome.

## Project Introduction

“Stack the red block on the green block.”

A large model can understand this instruction. But even if the robotic arm completes every action in the plan, the red block may still slip out of the gripper halfway through. How does the large model know the block has fallen, and how does it get the robotic arm to grasp it again?

This tutorial starts from a task like stacking blocks and introduces the two roles an agent can play in a robot system.
