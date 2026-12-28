---
repo: "elliotwutingfeng/railrailrail"
name: "railrailrail"
description: "🚇 Route planner for all stages of the Singapore MRT/LRT rail network (1987-2040+)."
readmeQualityOk: true
url: "https://github.com/elliotwutingfeng/railrailrail"
homepage: "https://panda.observer/singapore-mrt-2040"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["bplrt", "ccl", "crl", "dtl", "ewl", "jrl", "metro", "nel", "nsl", "pglrt"]
stars: 8
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2024-07-09T02:10:54Z"
lastCommitAt: "2026-12-28T14:27:53Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 60
maintainers: ["renovate[bot]", "elliotwutingfeng", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/69aaa65d1271e3c01ef41772b8b2a6f171f26dce9ab0b4f584b2472d0094f18d/elliotwutingfeng/railrailrail"
---

Route planner for all stages of the Singapore MRT/LRT rail network (1987-2040+).

railrailrail finds fastest routes between any 2 stations on the Singapore MRT/LRT rail network. It supports all known past and future stages of the network (1987-2040+).

## Features

- Preset configurations for all known stages of the MRT/LRT network, in the [TOML](https://toml.io) file format.
- Customize every station-to-station travel time, interchange transfer time, and station dwell time, by editing the TOML config file directly.
- Optionally enable walking routes between nearby stations.
- Find the circuity ratio of a fastest route. The circuity ratio is the total distance travelled divided by the [great-circle (haversine) distance](https://en.wikipedia.org/wiki/Great-circle_distance) between origin station and destination station. Smaller circuity ratio implies a more direct and efficient route.

## Requirements

- Python 3.15+
- [uv](https://docs.astral.sh/uv) 0.14.0+
- GNU Make

Works natively on a POSIX/UNIX-like environment like Linux/macOS. Windows users should use the [Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/install).
