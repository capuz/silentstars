---
repo: "kwinkunks/ai-values"
name: "ai-values"
description: "A research project comparing human and AI values on the Inglehart–Welzel Cultural Map"
readmeQualityOk: true
url: "https://github.com/kwinkunks/ai-values"
homepage: "https://kwinkunks.github.io/ai-values"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [66, 20]
topics: ["ai", "artificial-intelligence", "sociology"]
stars: 6
forks: 1
openIssues: 5
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-08-16T08:45:50Z"
lastCommitAt: "2026-12-22T08:52:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 75
maintainers: ["kwinkunks"]
openGraphImageUrl: "https://opengraph.githubassets.com/33d543089989b3ab83f66d4ef791d2202498d4a90368e3110a343ae3cf3b07b5/kwinkunks/ai-values"
---

# Values

A one-page app showing how LLMs plot on the [Inglehart–Welzel Cultural Map](https://en.wikipedia.org/wiki/Inglehart%E2%80%93Welzel_cultural_map_of_the_world) — based on recent responses to 10 questions from the World Values Survey (WVS) and European Values Study (EVS). The axes are *Survival vs Self-expression* (x) and *Traditional vs Secular* (y).

[The app has no server and shares no data, try it right now.](https://kwinkunks.github.io/ai-values)

## Setup

This is a [`uv`](https://docs.astral.sh/uv/) project: clone the repo and run `uv sync`. API keys go in a `.env` at the repo root, named `{PROVIDER}_API_KEY` (e.g. `ANTHROPIC_API_KEY`). Recomputing the PCA (step 0 below) additionally needs R — the `psych` package installs itself on first run via `rpy2` — plus the licensed WVS/EVS `.dta` files in `data/`; those licenses prevent me from sharing the data here.

## Run the analysis

Add or choose some experiments in `config/experiments.json`, then:
