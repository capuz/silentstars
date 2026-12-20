---
repo: "videogames-ai/videogames-ai"
name: "videogames-ai"
description: "Train models on retro games. AI vs AI contest."
readmeQualityOk: true
url: "https://github.com/videogames-ai/videogames-ai"
homepage: "https://www.videogames.ai"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["reinforcement-learning", "machine-learning", "pytorch", "retrogaming", "videogames"]
stars: 42
forks: 11
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2021-09-09T13:02:28Z"
lastCommitAt: "2026-12-20T14:51:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 50
undervaluedScore: 25
maintainers: ["MatPoliquin"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/404723910/05c40362-8f5b-457d-a546-8070be5cc661"
---

# videogames-ai

Write a private Python agent, play against it and benchmark it in a local research environment. The `videogames-ai` package installs the `vgsai` command and the `videogames_ai` Python module. Each game repository provides its own runner, observations, defaults and starter project.

No account, game package publication or upload is required. Use trusted game checkouts and agents. Tests and matches run local code with your permissions. A local report cannot certify which method produced it.

## Install the SDK

The SDK supports Python 3.10 and later. Use Python 3.12 for the full NHL94 walkthrough. To install a published release in a virtual environment, run

```bash
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install videogames-ai
vgsai games
```

For development, install from the [SDK checkout](https://github.com/videogames-ai/videogames-ai) with `python -m pip install -e .` in an active virtual environment.

## Link a game and create an agent

Set `GAME` to your local [nhl94-ai](https://github.com/videogames-ai/nhl94-ai) checkout containing `vgsai-game.toml`. Run these commands from the workspace where you want to keep your agent.
