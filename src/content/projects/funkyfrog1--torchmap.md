---
repo: "FunkyFrog1/TorchMap"
name: "TorchMap"
description: "A local dashboard for model lineage, training curves, and checkpoint evaluations."
readmeQualityOk: true
url: "https://github.com/FunkyFrog1/TorchMap"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [75, 21]
topics: ["experiment-tracking", "local-first", "machine-learning", "model-lineage", "training-monitoring", "visualization"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-11-04T04:36:37Z"
lastCommitAt: "2026-12-03T02:52:35Z"
lastReleaseAt: "2026-12-03T02:53:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 35
maintainers: ["FunkyFrog1"]
openGraphImageUrl: "https://opengraph.githubassets.com/5957a018648e8be458d3eb7a3f47b575de24ddc5ba72b2fb139738e1b1d869db/FunkyFrog1/TorchMap"
---

# TorchMap

**Manage your models on a map.**

Give each model version a card. Connect cards to show what came from where, then open any card to find what changed, how it trained, and which checkpoint earned each score.

[Quick start](#quick-start) · [Use it from AI agents](#use-torchmap-from-ai-agents) · [Connect your runs](#connect-your-runs) · [简体中文](https://github.com/FunkyFrog1/TorchMap/blob/HEAD/docs/README.zh-CN.md)

The roadmap groups versions by date or generation. Select a card to trace its ancestors. [See both layouts in motion](https://github.com/FunkyFrog1/TorchMap/blob/HEAD/docs/assets/torchmap-layouts.gif)

## Quick start

Requires **Node.js 22 or later**.

```sh
git clone https://github.com/FunkyFrog1/TorchMap.git
cd TorchMap
npm start
```

Open the local viewer and try the built-in model roadmap. [Open TorchMap locally](http://127.0.0.1:18770)

To try training and evaluation together, keep the viewer running and open a second terminal in the same folder.

```sh
node examples/walkthrough.mjs
```

Open the URL printed by the script. This fictional project includes a baseline, a run continued from a 40K EMA checkpoint, and evaluations linked to specific checkpoints.
