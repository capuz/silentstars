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
recentReleases: 9
createdAt: "2026-11-10T13:23:35Z"
lastCommitAt: "2026-12-28T16:15:28Z"
lastReleaseAt: "2026-12-21T09:07:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 60
maintainers: ["HimLeoing"]
openGraphImageUrl: "https://opengraph.githubassets.com/571f6d690e81f5811cb68ac77a38a5c48ec4fd9fadc4c62bb59a49fd1f4b0a06/HimLeoing/dsh-progress"
---

**dsh-progress** is a draggable panel for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web and Desktop. Follow the current step, see what each subagent is doing, and check the latest test result.

## Two assessment modes

Switch modes during a run. AI assistance is off by default and may incur provider charges. Both estimates can drop after rework. Only a successful finish reported by Harness marks the turn 100% complete.

## Panel layout

## From start to finish

A coffee shop sales report in DSH. Two subagents implement category totals and checks in parallel. The lead runs the tests and verifies the report.

The report was written after the first test run, so the panel flagged a recheck. The next turn added a repeated-category test and passed all five tests.

## Parallel operations

Seven checks run in the background while the lead waits for results. All eight operations appear in one panel.
