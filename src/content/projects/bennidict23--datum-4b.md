---
repo: "bennidict23/Datum-4B"
name: "Datum-4B"
description: "Datum: A Simple yet Surprisingly Strong Baseline for Native Robot-Use Agents. Fine-tune Qwen3.5-4B with scripted demonstrations in simulation. Includes LIBERO evaluation, SFT and RL checkpoints, and real-robot demos."
readmeQualityOk: true
url: "https://github.com/bennidict23/Datum-4B"
homepage: "https://bennidict23.github.io/Datum-4B/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["embodied-ai", "libero", "reinforcement-learning", "robot-manipulation", "robot-use-agent", "robot-use-agents", "robotics", "sim-to-real", "supervised-fine-tuning", "vision-language-model"]
stars: 38
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-14T15:55:03Z"
lastCommitAt: "2026-12-25T10:54:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 20
maintainers: ["bennidict23", "Lingkai-Kong"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b137912e3d332a13c69770963c56e5072cb8fbcaffa6ff2fff3742635a02ec9/bennidict23/Datum-4B"
---

**Datum** teaches vision–language models to control robots **without human demonstrations or a stronger teacher model**. We use scripts to generate demonstrations from simulator state. At each step, the script explains how to choose the next move and gives the corresponding command for the arm and gripper.

With **supervised fine-tuning (SFT) alone**, Datum-4B achieved a **74.3% success rate on LIBERO**. That matches the **74.4%** achieved by [PEAR-27B](https://arxiv.org/abs/2611.18562), a larger robot agent trained with online reinforcement learning (RL). Datum-4B used about **1/880 of PEAR’s estimated training compute** on LIBERO. The same model controlled a real robot without further training. Adding online RL raised its LIBERO success rate to **80.6%**.

*Trained in simulation, tested on a real arm. These sped-up clips show three successful trials with Datum-4B-SFT.* [Watch the full videos](https://bennidict23.github.io/Datum-4B/#demos)

## See Datum in Action

### Reasoning and acting in simulation

> Pick up the chocolate pudding and place it in the basket.
