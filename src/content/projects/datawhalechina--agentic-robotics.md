---
repo: "datawhalechina/agentic-robotics"
name: "agentic-robotics"
description: "\"Agentic Robotics\" is a tutorial on how large models use tools to direct robots to complete tasks, how to improve them, and how to judge whether an improvement is effective. It covers theory, simulation experiments, and real-robot practice."
originalDescription: "《机器人智能体》介绍大模型怎样通过工具指挥机器人完成任务，怎样改进，以及怎样判断改进是否有效。包括理论、仿真实验和真机实战。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/datawhalechina/agentic-robotics"
homepage: "https://datawhalechina.github.io/agentic-robotics/"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [77, 22]
topics: ["agent-harness", "agentic-robotics", "embodied-ai", "llm-agent", "recursive-self-improvement", "rsi", "tool-calling", "robot-use-agent", "rua"]
stars: 43
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2026-11-22T11:05:59Z"
lastCommitAt: "2026-12-18T21:53:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 36
maintainers: ["bokang-ugent", "zhzspace", "ruyiluo"]
openGraphImageUrl: "https://opengraph.githubassets.com/b290810b022a50dbe53ab56a1bd11b2bfe6ae854b79a70c16b3c066a2cf61f95/datawhalechina/agentic-robotics"
---

> **Caution**
>
> Alpha internal test version. The 13 theory chapters are complete, and SO-101 experiments 1–7 and [R1-7A experiments 1–2](https://github.com/datawhalechina/agentic-robotics/blob/HEAD/docs/simulation/unitree-r17a/index.md) have been published. The remaining experiments and real-robot practice are still being written. There may be omissions; issues are welcome.

## Project Introduction

"Stack the red block on the green block."

A large model can understand this instruction. But even if the robotic arm completes every planned action, the red block may still slip out of the gripper partway through. How does the large model know the block has fallen, and how can it make the arm grasp again?

This tutorial uses the SO-101 block-stacking task and the R1-7A marker-organizing task as examples to introduce the two roles an agent plays in a robotic system.
