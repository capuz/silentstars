---
repo: "NARUTO-2024/Chronicle"
name: "Chronicle"
description: "Chronicle — Real-Time Dual-Brain Voice Agents"
readmeQualityOk: true
url: "https://github.com/NARUTO-2024/Chronicle"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 10
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-23T06:59:57Z"
lastCommitAt: "2026-12-29T08:07:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 69
undervaluedScore: 11
maintainers: ["NARUTO-2024"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd1634f379e9a88b0292ac5526a3693eb3dc516ff9054ca1166885fc994e736b/NARUTO-2024/Chronicle"
---

Yangzhuo Li<sup>1*</sup>, Yifu Chen<sup>2*†</sup>, Shengpeng Ji<sup>2*</sup>, Shangyue Jia<sup>3</sup>, Hongchen Pan<sup>1</sup>,<br>
  Changhao Pan<sup>2</sup>, Jingyu Lu<sup>2</sup>, Tianle Liang<sup>2</sup>, Haorong Ying<sup>1</sup>, Wenrui Liu<sup>2</sup>,<br>
  Fei Liu, Sitong Cheng, Liumeng Xue<sup>3</sup>, Lin Li<sup>1†</sup>, Qingyang Hong<sup>1†</sup>

**Chronicle** trains and evaluates voice agents that keep talking while they work. The full-duplex **front-brain** can answer directly, use a local tool, or delegate a longer task to the **back-brain**. A replaceable **harness** carries instructions, requests, and results between them.

## WavAgentBench

**WavAgentBench** measures whether a voice agent keeps up when a user changes a request, asks about progress, or answers a worker’s question. Its **1,007 examples** come from **15 software engineering and general task sources**.

**749 single-turn snapshots** hold the visible history fixed to compare the next reply and action. **258 end-to-end tasks** run in live sandboxes to check what the system actually accomplishes.
