---
repo: "bassimeledath/chowbench"
name: "chowbench"
description: "Kitchen Rush: a benchmark for accurate AND fast native tool calling"
readmeQualityOk: true
url: "https://github.com/bassimeledath/chowbench"
language: "Python"
languages: ["Python"]
languagePcts: [83]
stars: 11
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-02T18:10:18Z"
lastCommitAt: "2026-12-23T10:45:20Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 52
maintainers: ["bassimeledath", "phuchonguyen"]
openGraphImageUrl: "https://opengraph.githubassets.com/712936ae8487de979dd35d0ad0d804bd56cb330033b6faf648754cf056f1654e/bassimeledath/chowbench"
---

**How complex a job can an AI agent reliably finish, and what does it cost?**

ChowBench puts one AI agent in charge of a kitchen. It uses tools to prepare dishes, juggles orders as they arrive and decides what can wait. Serve 15 orders perfectly and miss the 16th by a second, and the whole kitchen fails.

[Results](#results) · [Game and rules](#game-and-rules) · [Calibration](#calibration) · [Try it](#try-it) · [Submit results](#submit-results) · [Contribute](#contribute)

## Results

We ran **16 models across 960 games**. At each level, every model played the same 15 kitchens once. One missed order ends the game.

[Results CSV with 95% Wilson intervals](https://github.com/bassimeledath/chowbench/blob/HEAD/docs/chowbench-results.csv) · [Model settings](https://github.com/bassimeledath/chowbench/blob/HEAD/docs/v4/full-clear-roster.json) · [Replays](https://github.com/bassimeledath/chowbench/blob/HEAD/ui/buttercup/README.md)

- **Win rate** = games in which every order was served on time ÷ games played.
- **Cost per win** = total API spend on wins and losses ÷ wins. A dash means the model never won at that level.
