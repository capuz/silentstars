---
repo: "lemonnova/free-clash-nodes"
name: "free-clash-nodes"
description: "Daily-tested free Clash node pool: dual verification of real outbound connectivity and bandwidth, Asia-first (HK/SG/TW), with subscription links and re-runnable scripts."
originalDescription: "每日实测的免费 Clash 节点池：真实出网 + 带宽双重验证，亚洲优先（HK/SG/TW），附订阅链接与可复跑脚本。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/lemonnova/free-clash-nodes"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [63, 32]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-06T04:52:22Z"
lastCommitAt: "2026-12-26T20:35:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 41
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/817aaf4cf4ec2da135bef135f43b0982142e70c5b6b3944792835e0698f373e8/lemonnova/free-clash-nodes"
---

## Practical use in mainland China

| Scenario | What to choose |
| --- | --- |
| Times out when opened in the evening | Re-check with new connections over two rounds in the evening, and retest the same batch of lines during the day. See [this round's pass count and failure reasons](https://github.com/lemonnova/free-clash-nodes/blob/HEAD/NODES.md). |
| Latency tests show numbers, but Google won't open | Besides testing 204, also check the homepage content. Eliminate nodes that redirect, show verification pages, or have certificate errors. You can re-check on the current network with [local retest](https://github.com/lemonnova/free-clash-nodes/blob/HEAD/tools/client/). |
| Switched broadband, and nodes that worked before fail | [Retest with your own broadband](https://lemonnova.github.io/free-clash-nodes/#local): export the lines that pass locally as a config, or compare two reports. |
