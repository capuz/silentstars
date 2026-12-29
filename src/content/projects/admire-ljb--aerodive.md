---
repo: "Admire-ljb/AeroDive"
name: "AeroDive"
description: "UAV vision-language navigation in simulation with TravelUAV and PyRUA-Skydive."
readmeQualityOk: true
url: "https://github.com/Admire-ljb/AeroDive"
language: "Python"
languages: ["Python"]
languagePcts: [75]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-17T01:20:56Z"
lastCommitAt: "2026-12-29T05:33:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 15
maintainers: ["Admire-ljb"]
openGraphImageUrl: "https://opengraph.githubassets.com/718e0aabb6a991aac6d7857fdebf8cf4dea75d202516d3dbd64d822497825e36/Admire-ljb/AeroDive"
---

# AeroDive

[arXiv:2612.30655](https://arxiv.org/abs/2612.30655) · [PDF](https://arxiv.org/pdf/2612.30655) · [BibTeX](#citation)

> We've completely solved zero-shot UAV vision-language navigation.<br>
> A new era—the AeroDive era—is coming. 👀

## Introduction

AeroDive is a framework for zero-shot UAV vision-language navigation in simulation. It connects PyRUA-Skydive to TravelUAV so you can give a drone a flight instruction in plain language.

At each step, Skydive uses the front, left, right, rear and downward camera views to plan the next move, request a descent or stop. AeroDive executes the commands in AirSim and returns updated views and motion feedback to Skydive.

## Flight demo

**Find the purple car angled across the road beside the rock face.**

## Getting started

Use Bash on Linux with Git, Python 3.11 and `venv`. You can prepare the task list without a GPU or a Skydive account.
