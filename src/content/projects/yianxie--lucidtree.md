---
repo: "YianXie/LucidTree"
name: "LucidTree"
description: "An implementation of Go AI with Neural Network and Monte Carlo Tree Search, similar to AlphaZero."
readmeQualityOk: true
url: "https://github.com/YianXie/LucidTree"
homepage: "https://huggingface.co/YianXie/LucidTree"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["go-ai", "python", "pytest", "pytorch", "mcts", "minimax", "nn", "alphazero"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-12-15T11:04:12Z"
lastCommitAt: "2026-12-19T13:22:30Z"
lastReleaseAt: "2026-04-18T06:14:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 72
maintainers: ["YianXie", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1116771427/74e47a9a-106e-4112-a111-55d79accb23c"
discussionCount: 1
postedAt: "2026-12-15T23:52:37.643Z"
---

# LucidTree

An implementation of Go AI with Neural Network and Monte Carlo Tree Search, similar to AlphaZero.

There is no hosted version: LucidTree runs on your own machine. To use it through the [LucidGo](https://github.com/YianXie/LucidGo) web app, follow LucidGo's quickstart, which sets up both. To run only this API:

```bash
git clone https://github.com/YianXie/LucidTree && cd LucidTree
make setup       # install dependencies (uv), download the v1/v2/v3 checkpoints
make runserver   # API at http://localhost:9000/api/
```

## Contents

- [Data and Model Download](#data-and-model-download)
- [Development](#development)
- [REST API](#rest-api)
- [Training the v2 / v3 Network](#training-the-v2--v3-network)
- [Measuring Strength](#measuring-strength)
- [Tests](#tests)
- [CI/CD](#cicd)

## Data and Model Download

- Raw SGFs and processed shards: [YianXie/LucidTree](https://huggingface.co/datasets/YianXie/LucidTree) on Hugging Face
- `.pt` checkpoints (v1, v2, v3) and model card: [YianXie/LucidTree](https://huggingface.co/YianXie/LucidTree) on Hugging Face
