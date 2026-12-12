---
repo: "YehiaGewily/THAAD-Simulation"
name: "THAAD-Simulation"
description: "Deterministic Python simulation of terminal ballistic missile defense: radar (RAE + Doppler), KF6/EKF7 tracking with drag estimation, impact-point fire control, PN/APN/ZEM guidance, two-stage hit-to-kill dynamics, Monte Carlo sweeps, and a FastAPI workstation with 3D replays. Educational only."
readmeQualityOk: true
url: "https://github.com/YehiaGewily/THAAD-Simulation"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [42, 39]
topics: ["simulation", "extended-kalman-filter", "fastapi", "guidance-navigation-control", "kalman-filter", "missile-defense", "monte-carlo", "physics-simulation", "proportional-navigation", "python"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2025-11-25T22:33:38Z"
lastCommitAt: "2026-12-12T18:57:25Z"
lastReleaseAt: "2026-11-17T13:17:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 61
maintainers: ["YehiaGewily"]
openGraphImageUrl: "https://opengraph.githubassets.com/606541214ed4a5f8340cd30cece5ac4f23e0f27455a94d1875cff55b56cd47a1/YehiaGewily/THAAD-Simulation"
---

# THAAD-Style Terminal Intercept Simulation


A deterministic Python simulation of **terminal ballistic missile defense**—modeling radar sensing, Kalman state estimation, impact-point fire control, proportional/optimal guidance, and hit-to-kill two-stage vehicle dynamics.

> ⚠️ An educational and hobby simulation. It models no real weapon system, and all vehicle, sensor, and engagement numbers are illustrative.

---

## Documentation Map

| Guide | What's Inside |
| --- | --- |
| **Overview (this page)** | Simulation scope, closed-loop architecture, YAML modes, headline results, and repository map |
| **[How to Run](https://github.com/YehiaGewily/THAAD-Simulation/blob/HEAD/docs/running.md)** | Installation, CLI deterministic runs, multi-core Monte Carlo & `--sweep` campaigns, `--serve`, and `pytest` |
| **[Mathematical Model & Verification](https://github.com/YehiaGewily/THAAD-Simulation/blob/HEAD/docs/methods.md)** | Equations of motion, RK4 burnout splitting, KF6/EKF7, RAE covariance, PN/APN/ZEM laws, and NEES/NIS proofs |
