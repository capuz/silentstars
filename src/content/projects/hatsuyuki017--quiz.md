---
repo: "Hatsuyuki017/Quiz"
name: "Quiz"
description: "Xi Thought Review Question Bank: an online quiz tool for Xi Jinping Thought on Socialism with Chinese Characteristics for a New Era"
originalDescription: "习思想复习题库——习近平新时代中国特色社会主义思想在线刷题工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Hatsuyuki017/Quiz"
homepage: "https://study.hatsuyuki.app/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-30T13:57:57Z"
lastCommitAt: "2026-12-27T10:34:40Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 68
undervaluedScore: 48
maintainers: ["Hatsuyuki017", "claude", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c77c76f43587a1f624a94b75aeb3947d5a6a52f1f78c821e49c03994bb297ef/Hatsuyuki017/Quiz"
---

## Try a question first

**STATX 303 · Stochastic Processes**　Single-choice question, adapted from [MC01](https://github.com/Hatsuyuki017/Quiz/blob/7583feb6997f2f48abe6521f054919ecd9560e93/banks/2026-s2/statx303.json#L1743).

Look at the Markov chain on the cover. Starting from 1, the probability of staying at 1 and of moving to 2 are each 50%. The probability of moving from 2 to 1 is 20%.

**Starting from state 1, what is the probability of being in state 1 after two steps?**

**A**　0.35　　 **B**　0.25　　 **C**　0.50　　 **D**　0.65

**A · 0.35**. There are two paths that end in state 1 after two steps.

| Path | Probability |
| :--- | ---: |
| 1 → 1 → 1 | 0.5 × 0.5 = 0.25 |
| 1 → 2 → 1 | 0.5 × 0.2 = 0.10 |

The two paths are mutually exclusive, so their probabilities add to **0.35**. If you chose B, you may have counted only the case of staying put for two consecutive steps and missed the path that leaves and then returns.
