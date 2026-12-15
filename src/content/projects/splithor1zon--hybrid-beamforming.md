---
repo: "splithor1zon/hybrid-beamforming"
name: "hybrid-beamforming"
description: "Partial implementation of the research paper \"Sohrabi, Foad, & Yu, Wei (2016). Hybrid Digital and Analog Beamforming Design for Large-Scale Antenna Arrays\" in Python."
readmeQualityOk: true
url: "https://github.com/splithor1zon/hybrid-beamforming"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["beamforming", "mimo", "large-scale-antenna-systems", "massive-mimo", "millimeter-wave", "phase-shifter", "precoding"]
stars: 18
forks: 5
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2022-08-19T01:06:42Z"
lastCommitAt: "2026-12-15T23:36:45Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 39
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/c21feec7b2cba30004bae8e2c66c747d23a63960c1302f7c06f339adab2da9ba/splithor1zon/hybrid-beamforming"
---

# Hybrid Beamforming Demo

> **Original 2022 implementation:** The original single-file, non-AI implementation (updated only with minimal bug and dependency compatibility fixes) is preserved in [`original-impl/`](https://github.com/splithor1zon/hybrid-beamforming/blob/HEAD/original-impl/). The root directory contains the refactored, modular full-paper implementation (`hbf/`, `main.py`, and `tests/`).

Python implementation of the paper (assisted with Gemini 4 Neon):
**"Sohrabi, Foad, & Yu, Wei (2016). Hybrid Digital and Analog Beamforming Design for Large-Scale Antenna Arrays."**

## Motivation

Moving to millimeter-wave (mmWave) frequencies introduces severe path loss and penetration loss, which can be compensated by deploying large-scale antenna arrays for highly directional beamforming and spatial multiplexing. Conventional fully digital beamforming requires one dedicated RF chain per antenna element, which becomes prohibitive in cost and power consumption for large arrays.
