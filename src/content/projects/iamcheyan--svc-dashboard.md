---
repo: "iamcheyan/svc-dashboard"
name: "svc-dashboard"
description: "Zero-dependency Python dashboard listing local TCP services plus load/CPU/memory/disk stats"
originalDescription: "Zero-dependency Python dashboard listing local TCP services plus load/CPU/memory/disk stats"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/iamcheyan/svc-dashboard"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [75]
stars: 31
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-10T12:47:25Z"
lastCommitAt: "2026-11-30T14:13:40Z"
status: "thriving"
tags: []
healthScore: 78
undervaluedScore: 36
maintainers: ["iamcheyan", "iamcheyan-netizen"]
openGraphImageUrl: "https://opengraph.githubassets.com/d471ada4d96a091d9444a35409ca3414c9b2c3fe14fba823247e290d861849e8/iamcheyan/svc-dashboard"
---

# svc-dashboard

An overview of locally listening services: a browser-based list of the external TCP services currently running in the background on the server, showing system load, CPU, memory, and disk status, OMP/Codex agent tasks, goal progress, scheduled tasks, service management, health checks, and garbage cleanup.

Implemented with the pure Python standard library, with zero third-party dependencies. Access it at `http://<服务器>/` (listens on port 80 by default).

## Project structure

The single file has been split into a **thin entry point + backend package + static frontend** (keeping the pure standard library with zero dependencies, so `python3 dashboard.py` runs directly):…
