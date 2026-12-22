---
repo: "miwate/getting-over-it-rl"
name: "getting-over-it-rl"
description: "Reinforcement learning on Getting Over It with Bennett Foddy"
readmeQualityOk: true
url: "https://github.com/miwate/getting-over-it-rl"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["getting-over-it", "reinforcement-learning", "reinforcement-learning-agent", "reinforcement-learning-algorithms", "reinforcement-learning-environments"]
stars: 57
forks: 5
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-09-24T09:26:21Z"
lastCommitAt: "2026-12-22T20:13:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 37
maintainers: ["miwate", "krzim", "YuhanXingGH"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6e40300cbdebcf54d3013e68b49f1f0f4425f4c16b07c80e414884ee8831c57/miwate/getting-over-it-rl"
discussionCount: 0
---

# Getting Over It RL

Reinforcement learning on *Getting Over It with Bennett Foddy*.

A plugin runs inside the game and lets Python control it over a local socket. The game moves only when Python asks,
and any moment can be saved and loaded.

## Features

- Step the physics in lockstep. One action is k physics steps of 1/120 s.
- Save and load the game state. Replays from a saved state are exact within a game session.
- Act through the game's mouse input.
- Read the pot and hammer state, contacts, progress along the route and distances to the terrain.
- Skip menus and sound, turn rendering off or run headless, and run several games in parallel.
- Use it as a Gymnasium environment or train with PPO (Stable-Baselines3).
- Simulate the physics on a GPU with a port of Box2D 2.3.1 in JAX (`goi_jax/box2d`).

## Requirements

- Windows x64 and the game on Steam. Use the standard setup for 1.7. See the 1.86 setup below for the Unity 6 build.
- [BepInEx 5.4.23.5](https://github.com/BepInEx/BepInEx/releases/tag/v5.4.23.5) (x64).
- .NET SDK 6 or newer.
- [uv](https://docs.astral.sh/uv/) and Python 3.10+.
