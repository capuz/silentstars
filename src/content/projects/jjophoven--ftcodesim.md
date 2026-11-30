---
repo: "jjophoven/FTCodeSim"
name: "FTCodeSim"
description: "simulates driver station, opmode selection, telemetry, gamepad input via keyboard, and line by line opmode debugging"
readmeQualityOk: true
url: "https://github.com/jjophoven/FTCodeSim"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 13
forks: 7
openIssues: 12
closedIssues: 24
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-20T00:53:43Z"
lastCommitAt: "2026-11-30T14:11:33Z"
lastReleaseAt: "2026-08-16T02:09:37Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 86
undervaluedScore: 34
maintainers: ["jjophoven", "AchintyaAkula", "Froze-N-Milk"]
openGraphImageUrl: "https://opengraph.githubassets.com/4321369f4d28db0a3d1d09e1bdc8bcdbfac67e4ba67893b3b2b65cc8b972a889/jjophoven/FTCodeSim"
---

https://github.com/user-attachments/assets/8d33261f-094c-4cb3-9bf3-9e1ee5f3c3f3

## FTCodesim runs your existing FTC code *without* a physical robot.

# Features
- **Line-by-line debugging** with breakpoints
- **Simulated mecanum drive** using per-wheel motor acceleration models fit from real-world data
- **Live TeleOp input** from a local keyboard or controller
- **Emulated Driver Station** with OpMode selection, init, start, stop, and telemetry
- **Fake hardware layer** that runs existing FTC code without modifying your OpModes
- **Motor modeling and trajectory simulation** for testing motor models, controllers, and robot behavior against real data

# How it works
The simulator sends live robot data to [AdvantageScope](https://docs.advantagescope.org/) for visualization and connects to a local Driver Station application over a socket. The Driver Station provides gamepad input, OpMode controls, and telemetry, allowing existing FTC code to run in a fully simulated environment.
