---
repo: "MasWag/FalCAuN"
name: "FalCAuN"
description: "Falsification of CPS via Automata Learning"
readmeQualityOk: true
url: "https://github.com/MasWag/FalCAuN"
homepage: "https://maswag.github.io/FalCAuN/"
language: "Java"
languages: ["Java", "Jupyter Notebook"]
languagePcts: [55, 26]
topics: ["simulink", "testing-tools", "model-based-testing", "automata-learning"]
stars: 7
forks: 5
openIssues: 1
closedIssues: 12
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2019-05-27T10:49:15Z"
lastCommitAt: "2026-12-22T12:59:51Z"
lastReleaseAt: "2022-02-28T00:31:02Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 90
undervaluedScore: 82
maintainers: ["dependabot[bot]", "MasWag"]
openGraphImageUrl: "https://opengraph.githubassets.com/6fade52cb519a116a338dfb5e3e016b5e0aa0386c8be4e440eb8e1c2db434a47/MasWag/FalCAuN"
---

FalCAuN
=======

This is the source code repository for FalCAuN ---  Falsification of CPSs via Automata Learning.
FalCAuN is a toolkit for testing black-box systems (e.g., cyber-physical systems) based on automata learning and model checking. Currently, systems implemented in Java and Simulink are supported.

Installation
------------

FalCAuN is implemented in Java. We suppose FalCAuN works on many UNIX-like operating systems. We tested FalCAuN on macOS 14.4.1 Sonoma, Ubuntu 22.04, and Arch Linux.

### Requirements

The requirements for the core module of FalCAuN are as follows.

- Java 21
- Maven
- LTSMin 3.1.0
  - This is not officially released yet.
  - You can download it from [HERE](https://github.com/Meijuh/ltsmin/releases/tag/v3.1.0).
- Owl 21.0: https://owl.model.in.tum.de/

The matlab module also requires the following.
