---
repo: "HimLeoing/dsh-progress"
name: "dsh-progress"
description: "Task progress for DeepSeek Harness. Local execution evidence, teammate progress, and optional AI observations."
readmeQualityOk: true
url: "https://github.com/HimLeoing/dsh-progress"
homepage: "https://www.npmjs.com/package/@himleoing/dsh-progress"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["dsh-plugin", "agent-tools", "deepseek-harness", "multi-agent", "progress-tracker", "task-progress"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-11-10T13:23:35Z"
lastCommitAt: "2026-12-02T09:30:06Z"
lastReleaseAt: "2026-11-13T20:09:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 51
maintainers: ["HimLeoing"]
openGraphImageUrl: "https://opengraph.githubassets.com/571f6d690e81f5811cb68ac77a38a5c48ec4fd9fadc4c62bb59a49fd1f4b0a06/HimLeoing/dsh-progress"
---

**dsh-progress** adds task progress to [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web and Desktop. See overall progress, current work, estimated remaining time, and each teammate's progress. Choose local estimation or AI assistance, and open details when needed.

## Two assessment modes

Both modes support checklists, independent teammate progress, and switching during a run. AI assistance is off by default and can incur provider charges when enabled. Percentages and remaining time are estimates; rework can reduce progress. All product images below come from real task execution.

## Panel layout

## Task details and developer mode

Both screenshots come from one real verification run: three checklist items, 97 passing tests, and five assessments. Click an image for its original size. Developer mode is off by default.

## From start to finish

## How it works

## Install

Requires **DeepSeek Harness >=0.2.2-rc.1** (Web and Desktop) and **Node.js >=24.9.0**. Tested on Harness 0.2.2-rc.3.

Install from npm:

```sh
dsh plugin --profile web add "@himleoing/dsh-progress@0.1.1-rc3"
```

Or install the same version from GitHub:
