---
repo: "AmazingAmbudance/HearthPilot"
name: "HearthPilot"
description: "HearthPilot is a ladder decision-model research project for the Standard mode of Hearthstone. It collects self-play trajectories in a simulator, trains policy and value models with Expert Iteration (ExIt), and compares search configurations using paired matches with the same seeds and swapped turn order."
originalDescription: "HearthPilot 是面向《炉石传说》标准模式的天梯决策模型研究项目。它在模拟器中采集自博弈轨迹，以专家迭代（ExIt）训练策略与估值模型，并用相同种子、交换先后手的配对对局比较搜索方案。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/AmazingAmbudance/HearthPilot"
language: "C#"
languages: ["C#"]
languagePcts: [85]
stars: 152
forks: 49
openIssues: 3
closedIssues: 7
watchers: 1
contributors: 4
recentReleases: 2
createdAt: "2026-12-14T05:23:50Z"
lastCommitAt: "2026-12-27T10:37:55Z"
lastReleaseAt: "2026-12-24T08:38:51Z"
status: "newborn"
tags: []
healthScore: 93
undervaluedScore: 33
maintainers: ["AmazingAmbudance", "Gdnaiteab", "xingbofeng"]
openGraphImageUrl: "https://opengraph.githubassets.com/79ad10827f5fca24e3c199fbd9fcaa023665ed3b1e363a80063ca08d77a73302/AmazingAmbudance/HearthPilot"
---

**Simplified Chinese** | [English](https://github.com/AmazingAmbudance/HearthPilot/blob/HEAD/README.en.md)

# HearthPilot

HearthPilot is an offline decision research project for the 37.2.2 Standard mode of Hearthstone. It collects self-play trajectories in a simulator, trains policy and value models with Expert Iteration (ExIt), and compares search configurations using paired matches with the same seeds and swapped turn order.

> **Note**: The author has already reached Legend rank with the `v6` model. This repository open-sources the offline simulator, neural search, training and evaluation framework, and a read-only client that displays suggestions in an overlay by reading Hearthstone's official logs. **The project does not include the final input execution and clicking layer.**
>
> **Demo video**: [Bilibili live demo (BV1DnCiz2EYU)](https://www.bilibili.com/video/BV1DnCiz2EYU/)
