---
repo: "PolyAI-LDN/dialog-dcn-1"
name: "dialog-dcn-1"
description: "PolyAI's Audio-native decision model: Dialog-DCN-1"
readmeQualityOk: true
url: "https://github.com/PolyAI-LDN/dialog-dcn-1"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 16
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2026-11-24T12:40:58Z"
lastCommitAt: "2026-12-14T09:36:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 44
maintainers: ["matthen", "schopde-nvidia", "pjczarnowska"]
openGraphImageUrl: "https://opengraph.githubassets.com/c51f46fd622b934263e0ce4879a72369588f61fa9cea2759ecaedf87058f32d8/PolyAI-LDN/dialog-dcn-1"
---

Dialog-DCN-1 is PolyAI's family of open-source audio decision models, built for streaming. They answer multiple-choice questions about the audio as it arrives, updating their decisions about 10 times a second. You can use them to make decisions as a live call streams in, or ask questions about the finished recording.

See the [model page](https://poly.ai/dialog-dcn-1) for live demos, results and hardware figures.

## Model sizes

Dialog-DCN-1 comes in four sizes, built on Qwen3-ASR-1.7B, Gemma 4 E4B, Qwen2.5-Omni-7B and Qwen3-Omni-30B-A3B. They
range from the 1.7B, which answers a live stream in under 50 ms, to the 30B-A3B, our most accurate. Pick the one that
fits your latency and GPU budget, for live calls or offline analysis. Each has bf16 weights, and all but the 1.7B also
have 4-bit weights (W4A16).
