---
repo: "lorserker/ben"
name: "ben"
description: "a game engine for bridge"
readmeQualityOk: true
url: "https://github.com/lorserker/ben"
language: "Python"
languages: ["Python"]
languagePcts: [64]
stars: 84
forks: 57
openIssues: 4
closedIssues: 153
watchers: 10
contributors: 14
recentReleases: 0
createdAt: "2022-06-02T09:24:02Z"
lastCommitAt: "2026-12-21T11:05:02Z"
lastReleaseAt: "2025-09-08T10:32:28Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 54
maintainers: ["ThorvaldAagaard", "frigoow", "BSalita"]
openGraphImageUrl: "https://opengraph.githubassets.com/24da35a423bf8d0d38958f8af8c14dd732d60cfebc584c0d479f8f60bdbd3c1b/lorserker/ben"
discussionCount: 11
---

# Bridge Engine

This is a game engine for [bridge](https://en.wikipedia.org/wiki/Contract_bridge).
It can be used as a robot player, to do analysis, or to develop AI for bridge.

The engine is built using machine learning (neural networks) and a double dummy solver: [bridge-solver](https://github.com/BSalita/bridge-solver) where its library is shipped, otherwise [DDS](https://github.com/dds-bridge/dds) through the `dds3` Python extension (see [src/ddsolver/README.md](https://github.com/lorserker/ben/blob/HEAD/src/ddsolver/README.md)).

To get a first impression of how the engine plays, please take a look at the [demo](https://lorserker.github.io/ben/demo/demo.html), or watch the bridge streamer Peter Hollands [demo the robot](https://www.youtube.com/watch?v=onG_V7vwxUk&t=150s) on IntoBridge.

For a few examples of how you can use the engine for analysis or development, see the [tutorials](#tutorials).

If you like the software, please consider making a donation to support the developers.


## Getting Started

### Installation

The engine runs on **Python 3.12**, with the neural networks using TensorFlow 2.21.0 (Keras 3.15.x).
