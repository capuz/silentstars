---
repo: "datawhalechina/agentic-robotics"
name: "agentic-robotics"
description: "\"Robot Agent\" introduces how large models direct robots through tools to complete tasks, how to improve them, and how to judge whether an improvement is effective. It covers theory, simulation experiments, and real-robot practice."
originalDescription: "《机器人智能体》介绍大模型怎样通过工具指挥机器人完成任务，怎样改进，以及怎样判断改进是否有效。包括理论、仿真实验和真机实战。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/datawhalechina/agentic-robotics"
homepage: "https://datawhalechina.github.io/agentic-robotics/"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [73, 26]
topics: ["agent-harness", "agentic-robotics", "embodied-ai", "llm-agent", "recursive-self-improvement", "rsi", "tool-calling", "robot-use-agent", "rua"]
stars: 42
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 18
recentReleases: 0
createdAt: "2026-11-22T11:05:59Z"
lastCommitAt: "2026-12-17T22:57:58Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 36
maintainers: ["bokang-ugent", "zhzspace", "ruyiluo"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea383522ab6d05e2037b63d051cb3fd73963c928230011eff1be3eafb084b181/datawhalechina/agentic-robotics"
---

> **Caution**
>
> Alpha internal test version. The theory section, 13 chapters, is complete; SO-101 experiments 1–7 and [R1-7A experiment 1](https://github.com/datawhalechina/agentic-robotics/blob/HEAD/docs/simulation/unitree-r17a/experiment-01.md) have been published. The remaining experiments and real-robot practice are still being written. The content may contain omissions; Issues are welcome.

## Project Introduction

"Stack the red block on the green block."

A large model can understand this instruction. But even if the robotic arm completes all planned motions, the red block may still slip out of the gripper midway. How does the large model know the block has fallen, and how does it get the robotic arm to grasp it again?

This tutorial uses SO-101 block stacking and R1-7A marker tidying as examples to introduce the two roles an agent plays in a robot system.
