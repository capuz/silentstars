---
repo: "Littleor/TurboRUA"
name: "TurboRUA"
description: "Think Faster, Act Better: Scaling Down Tool-Free Robot-Use Agents"
readmeQualityOk: true
url: "https://github.com/Littleor/TurboRUA"
homepage: "https://littleor.github.io/TurboRUA/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["embodied-ai", "robot-use-agents", "robotics", "rua"]
stars: 57
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-12-09T12:34:21Z"
lastCommitAt: "2026-12-29T10:27:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 20
maintainers: ["Littleor", "JuntaoTang"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f3fb2b2ee05c42401c71eb2a1fc61ff3633cf6819cf5ea77c6380871b8fe509/Littleor/TurboRUA"
---

### Think Faster, Act Better: Scaling Down Tool-Free Robot-Use Agents

**TurboRUA** is a framework for training and running compact, tool-free robot-use agents (RUAs). Our agent uses Qwen3.5-4B to generate robot actions directly from language instructions, RGB images, robot states, and interaction history, without external perception tools or motion primitives.

- **Train efficiently.** Training takes 344 A100 GPU-hours on a single 8×A100 node (8 h SFT + 35 h RL; ~5 h SFT with episode packing).
- **Think faster.** TurboRUA (RL) averages 8.62 s per action on one RTX 5090, 3.6× faster than 27B PEAR (31.02 s).
- **Act better.** TurboRUA (RL) achieves 74.7% success on LIBERO, on par with 27B PEAR (74.4%). It outperforms both PEAR and the tool-augmented CaPtain-4B on unseen LIBERO-Plus perturbations (68.9%) and LIBERO-Para object-reference paraphrases (63.3%).
