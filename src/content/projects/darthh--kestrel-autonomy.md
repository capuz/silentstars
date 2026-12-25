---
repo: "Darthh/kestrel-autonomy"
name: "kestrel-autonomy"
description: "Free Autonomy software that lets drone teams navigate, survey and search without GPS. When GPS is jammed, they still find their way home and land."
readmeQualityOk: true
url: "https://github.com/Darthh/kestrel-autonomy"
homepage: "https://kestrel-autonomy.com/"
language: "C++"
languages: ["C++", "TypeScript"]
languagePcts: [45, 33]
topics: ["autonomy", "dashboard", "drone", "kalman-filter", "python", "simulation", "uav", "cpp", "hivemind", "shield-ai"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-10T21:46:47Z"
lastCommitAt: "2026-12-25T03:51:34Z"
lastReleaseAt: "2026-12-22T22:44:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 54
maintainers: ["Darthh"]
openGraphImageUrl: "https://opengraph.githubassets.com/f99537f324fa713d8cdb85b41d358df9589bf610e561714b7bd54eca2e2b90e6/Darthh/kestrel-autonomy"
---

Kestrel is a GPS-denied navigation and mission-autonomy stack for simulated drones, written in C++17. The same core runs natively, in Python through pybind11, against PX4 over ROS 2 and MAVLink, and in the browser through WebAssembly, where the **Kestrel Command** ground station lets you plan a survey, fly it, break it and replay it.

## Contents

- [Why Kestrel exists](#why-kestrel-exists)
- [What the project implements](#what-the-project-implements)
- [Mission Bay survey](#mission-bay-survey)
- [Architecture](#architecture)
- [How a flight happens](#how-a-flight-happens)
- [Headline results](#headline-results)
- [Technology and repository map](#technology-and-repository-map)
- [Getting started](#getting-started)
- [Testing](#testing)
- [Documentation](#documentation)
- [Limitations](#limitations)
- [License](#license)

## Why Kestrel exists

A drone that loses GPS doesn't stop knowing where it is all at once. Its position estimate gets slowly worse, and whether that matters depends on what it is doing. It can keep surveying for minutes on visual odometry, but it should turn around well before its uncertainty could carry it across a geofence.
