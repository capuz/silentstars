---
repo: "Rasoubar/SwtorSim"
name: "SwtorSim"
description: "I've got no idea what I'm doing"
readmeQualityOk: true
url: "https://github.com/Rasoubar/SwtorSim"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [72, 22]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-05T02:04:12Z"
lastCommitAt: "2026-12-03T02:55:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 57
maintainers: ["Rasoubar", "Sinrai"]
openGraphImageUrl: "https://opengraph.githubassets.com/449d451414f834d38eb63a77ee202a47f4720a3f0d4334ee9b3ccc3b79ea8a8a/Rasoubar/SwtorSim"
---

# SwtorSim — SWTOR Discrete-Event Combat Simulation Engine

**SwtorSim** is a deterministic/Monte Carlo discrete-event combat simulator and game-data extraction suite for *Star Wars: The Old Republic* (SWTOR).

Unlike spreadsheet calculators or hardcoded rotation scripts, SwtorSim extracts ability, talent, discipline, gear, relic, and combat-curve blueprints directly from SWTOR's `.tor` (MYP) client archives and executes them inside a priority-queue discrete-event engine (`heapq`). It runs both natively on multi-core CPython 3.13+ and entirely in the browser via a zero-backend **Pyodide (WebAssembly)** Web Worker pool.

> **Run in Your Browser (No Install):** [Launch SwtorSim Web App](https://swtorsim.pages.dev)
>
> 

---
