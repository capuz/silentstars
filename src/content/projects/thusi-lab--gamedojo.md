---
repo: "THUSI-Lab/GameDojo"
name: "GameDojo"
description: "A benchmark for evaluating interactive agents in real-time and time-paused modes across 120 boss encounters in 20 game environments."
readmeQualityOk: true
url: "https://github.com/THUSI-Lab/GameDojo"
homepage: "https://gamedojo-benchmark.github.io/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-evaluation", "benchmark", "game-ai", "gymnasium", "reinforcement-learning", "vision-language-models", "game-agent", "interactive-ai"]
stars: 23
forks: 1
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-22T14:30:38Z"
lastCommitAt: "2026-11-30T14:14:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 20
maintainers: ["iTheresaApocalypse", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/32028428d8eb0eb81d1ec8280062c58f6a164e137c9966393ba81a20d7a69107/THUSI-Lab/GameDojo"
---

GameDojo evaluates interactive agents on 120 boss encounters across 20 game environments. It provides computer-use and semantic action interfaces, as well as real-time and time-paused interaction, to study how action abstraction and time constraints affect performance.

## To-do

- [x] Release the benchmark environments, training interfaces and PPO example, and evaluation harness.
- [ ] Release the 600-hour GameDojo-Data trajectory dataset.

## Download and set up

Use Python 3.12. Install Node.js to use symbolic observations in shared web games. Minecraft RGB rendering needs an OpenGL context.

```sh
git clone https://github.com/THUSI-Lab/GameDojo.git
cd GameDojo
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r environments/requirements-games.txt 'huggingface_hub==1.30.0'
python download_environments.py
python -m playwright install chromium
```
