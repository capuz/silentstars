---
repo: "noahfarr/boonta"
name: "boonta"
description: "Distributed reinforcement learning in JAX, built on the Podracer architectures."
readmeQualityOk: true
url: "https://github.com/noahfarr/boonta"
language: "Python"
languages: ["Python"]
languagePcts: [80]
topics: ["jax", "reinforcement-learning"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-07T17:21:26Z"
lastCommitAt: "2026-12-16T14:40:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 39
maintainers: ["noahfarr"]
openGraphImageUrl: "https://opengraph.githubassets.com/7008fec80e43eff54aee317f4775152ac643652b49e8afe98474d11cc69297eb/noahfarr/boonta"
---

# 🏜️ boonta

**Distributed reinforcement learning in JAX, built on the [Podracer architectures](https://arxiv.org/abs/2104.06272).**

*boonta* [ˈbuːn.tə]: the Boonta Eve Classic, the podrace Anakin Skywalker wins on Tatooine in *The Phantom Menace*.

## Why boonta

boonta is built to scale reinforcement learning up, in compute and in models. Training plays thousands of environments at once, keeps every device busy and grows from one GPU to a cluster without touching the algorithm. Models scale the same way, from a small network learning CartPole from scratch to LLMs and VLAs fine-tuned as agents, all trained by the same algorithms. And because the algorithm, the environment and the training loop stay out of each other's way, offline data, multi-agent self-play and curricula slot in without rewriting anything.

## A first run

A run is a handful of plain library calls. This one trains PPO on MinAtar Breakout for about 20M steps.
