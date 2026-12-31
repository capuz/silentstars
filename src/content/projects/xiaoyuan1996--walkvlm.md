---
repo: "xiaoyuan1996/walkvlm"
name: "walkvlm"
description: "walkvlm for blind walking"
readmeQualityOk: true
url: "https://github.com/xiaoyuan1996/walkvlm"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 15
forks: 5
openIssues: 3
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-09-01T06:17:48Z"
lastCommitAt: "2026-12-30T11:11:20Z"
status: "thriving"
tags: []
healthScore: 78
undervaluedScore: 34
maintainers: ["visualmacroscopicintelligence"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ef03506e7ce52bb919700c8bec43d3adb412ff300a02be044fcf867507ee487/xiaoyuan1996/walkvlm"
---

## Method & Dataset

### Dataset

The WAD dataset ([WalkAwareDataset](https://huggingface.co/datasets/xiaoyuan1996/WalkAwareDataset)) pairs walking videos with reminders for people who are blind or have low vision, covering 12k video–annotation pairs whose sources span different regions. The keyword-annotated training split used by WalkVLM-LR contains 10,146 records, of which 8,581 are navigation reminders carrying `keywords` and 1,565 are QA records. The frames are downloaded separately and take about 129 GB.

### Method

WalkVLM-LR reduces two kinds of redundancy:

| Redundancy | Reduced by | Mechanism |
|---|---|---|
| Within a reminder | GRPO rewards | Simplicity, fluency, accuracy and keyword rewards discourage unnecessary words |
| Across reminders | EAD | Decides when a reminder is needed, so the same situation is not announced repeatedly |
