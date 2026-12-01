---
repo: "FunkyFrog1/TorchMap"
name: "TorchMap"
description: "A local dashboard for model lineage, training curves, and checkpoint evaluations."
readmeQualityOk: true
url: "https://github.com/FunkyFrog1/TorchMap"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [74, 23]
topics: ["experiment-tracking", "local-first", "machine-learning", "model-lineage", "training-monitoring", "visualization"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-04T04:36:37Z"
lastCommitAt: "2026-12-01T09:06:25Z"
lastReleaseAt: "2026-11-27T03:17:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 30
maintainers: ["FunkyFrog1"]
openGraphImageUrl: "https://opengraph.githubassets.com/6859a344c23b8b87f8d2ca9e1b740c19eaabcb8eb5c48e524a012e670bfac27a/FunkyFrog1/TorchMap"
---

# TorchMap

**A local dashboard for model versions, training curves, and checkpoint evaluations.**

See which model a run started from, what changed, and which checkpoint produced its score. 把模型分支、训练曲线和测试结果放在同一张路线图上。

[Quick start](#quick-start) · [简体中文](https://github.com/FunkyFrog1/TorchMap/blob/HEAD/README.zh-CN.md) · [Connect your runs](#connect-your-runs) · [Codex skill](https://github.com/FunkyFrog1/TorchMap/blob/HEAD/.agents/skills/torchmap/SKILL.md)

The roadmap groups versions by date or generation. Select a card to trace its ancestors. [See both layouts in motion](https://github.com/FunkyFrog1/TorchMap/blob/HEAD/docs/assets/torchmap-layouts.gif)

## Quick start

Requires **Node.js 22 or later**.

```sh
git clone https://github.com/FunkyFrog1/TorchMap.git
cd TorchMap
npm start
```

Open the local viewer and try the built-in model roadmap. On Windows, you can also double-click `start.cmd` to launch the viewer. [Open TorchMap locally](http://127.0.0.1:18770)

To try training and evaluation together, keep the viewer running and open a second terminal in the same folder.

```sh
node examples/walkthrough.mjs
```
