---
repo: "datalayer/jupyter-rtc-test"
name: "jupyter-rtc-test"
description: "💪 Stress tests for 🪐 Jupyter 🧑‍🤝‍🧑 Real Time Collaboration (RTC)."
readmeQualityOk: true
url: "https://github.com/datalayer/jupyter-rtc-test"
homepage: "https://datalayer.ai"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [66, 31]
topics: ["jupyter", "rtc", "stresstest", "test", "python", "yjs"]
stars: 7
forks: 2
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2023-03-28T15:41:34Z"
lastCommitAt: "2026-12-27T15:28:50Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 83
undervaluedScore: 61
maintainers: ["echarles", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d7873dfd5a0f2f90149fb180f59376ff4b7ef5ccbb1fed6a4527802e1e7746a/datalayer/jupyter-rtc-test"
fundingLinks: ["GITHUB:https://github.com/datalayer"]
---

# 🪐 🧑‍🤝‍🧑 💪 Jupyter RTC Test

> Yjs versus Loro for real-time collaboration on Jupyter notebooks, measured.

**Yjs versus Loro at a glance.** A cell names the side with the better figure and by how much: the ratio of the two medians (**Loro** 2× on a time means Loro took half the time; on a size, half the bytes). `≈` means the difference is under 10% or within the spread of the repetitions: that run cannot tell them apart. `–` means not measured there.

**Overall, over 3 platforms:** with a single consumer **Loro** is the faster one (ahead in 22 of 39 comparisons, Yjs in 14, 3 too close to call); with many concurrent consumers, at the largest level reached, **Loro** is the faster one (ahead in 6 of 6 comparisons, Yjs in 0).
