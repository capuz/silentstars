---
repo: "hpoenixf/agent-harness-lab"
name: "agent-harness-lab"
description: "Runnable Agent Harness teaching examples with synthetic documents"
originalDescription: "Runnable Agent Harness teaching examples with synthetic documents"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hpoenixf/agent-harness-lab"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [63, 35]
stars: 5
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-23T15:54:36Z"
lastCommitAt: "2026-12-31T11:24:14Z"
lastReleaseAt: "2026-12-28T13:09:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 33
maintainers: ["hpoenixf"]
openGraphImageUrl: "https://opengraph.githubassets.com/87645937bd8fea077060ce3a241164cbd5452eeef66d17fbfed24e24db36d1c3/hpoenixf/agent-harness-lab"
---

# Agent Harness Lab

Agent Harness Lab focuses on **frontier experiments on core Agent mechanisms, engineering teaching, and companion code for the "Building an Agent Harness from Scratch" series**.

A correction that a tool has already read: why does the final answer still cite the old page? Here, you can start from two versions of a synthetic manual, trace every tool call step by step, swap the context strategy, and then re-check the answer against the same evidence.

## Pick a book

The offline investment-research assistant example for the novel "From a Frontend Veteran to an Agent Engineer" corresponds to six volumes and 34 chapters. First, run `node checks.ts` in `examples/journey` with Node.js 24 (or `python3 checks.py` with Python 3.11+) to reproduce the 12 checks, including the "Golden Week" misjudgment. Five other standalone exercises cover holding authorization, tool grouping, tool-selection regression, reminder writing, and cross-day triggering. Use `node route-regression.ts` to compare checking the closing price against explaining it. Use `node tool-groups.ts` to compare the requests made before and after the same tool is moved to a different group.
