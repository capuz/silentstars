---
repo: "AlessandroAvi/Master_Thesis"
name: "Master_Thesis"
description: "This repo contains the code developed for my master thesis"
readmeQualityOk: true
url: "https://github.com/AlessandroAvi/Master_Thesis"
language: "C"
languages: ["C"]
languagePcts: [77]
topics: ["stm32", "continual", "learning", "on", "line", "openmv", "openmv-cam-h7", "machine-learning", "cnn", "deep-learning"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-09-19T13:25:49Z"
lastCommitAt: "2026-12-29T10:27:58Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 80
undervaluedScore: 32
maintainers: ["AlessandroAvi"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dced521493a9018f3aaf751da489c1a7401feb87a3a22d00219757a44844ff1/AlessandroAvi/Master_Thesis"
---

# REPOSITORY STRUCTURE

The repo is structured in the following components:

- `Images`: contains images used in the readme files from both applications. It also contains images showing how the OpenMV training setup. 

- `Lattex`: contains the source for the Latex and all the images used for the thesis.

- `Letters_application`: contains the code developed for: i) the simulation of continual learning on the laptop, ii) the implementation of continual learning on the STM32 microcontroller. Inside the `STM` directory there is the C code used by the STM32 microcontroller. In `Python` there is the code used for the simulation on the laptop, the code for generating plots, tables, confusion matrices, and the code used for communication laptop-STM 

- `OpenMV_application`: the directory contains: the codes developed for the implementation of continual learning on the OpenMV camera (plus all the plots, the script for maintaining sync with the laptop, ...), the `stl` file used for 3D printing the camera support, a presentation used for setting up the ubuntu environment.
