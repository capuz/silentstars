---
repo: "guilyx/gantt-trampoline"
name: "gantt-trampoline"
description: "📊⏱️ A script generating GANTT Diagrams from TrampolineRTOS apps' traceback."
readmeQualityOk: true
url: "https://github.com/guilyx/gantt-trampoline"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["rtos", "real-time", "gantt-chat", "gantt-diagram", "gantt", "trampoline"]
stars: 5
forks: 1
openIssues: 6
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2020-04-21T22:27:07Z"
lastCommitAt: "2026-12-20T09:34:47Z"
lastReleaseAt: "2020-05-23T20:03:38Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 65
undervaluedScore: 38
maintainers: ["guilyx", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/af69d036edfd374720b82f28e7121cc5a49f273a0df127ae447e8b2675b2323b/guilyx/gantt-trampoline"
---

Generating GANTT scheduling diagrams from Trampoline's tracebacks
    ·
    ·

## Learn from this project

[docs/LEARNING.md](https://github.com/guilyx/gantt-trampoline/blob/HEAD/docs/LEARNING.md): flashcards on real-time scheduling (utilisation, Liu & Layland, RM vs DM, response-time analysis, preemption), built on Gantt charts this repo really produces.

## Table of Contents

* [Learn from this project](#learn-from-this-project)
* [About the Project](#about-the-project)
* [Setup](#setup)
* [Run](#run)
* [Roadmap](#roadmap)
* [Contribute](#contribute)
* [License](#license)
* [Contact](#contact)
* [Contributors](#contributors)

## About the Project

[TrampolineRTOS](https://github.com/TrampolineRTOS/trampoline) is a RTOS built by academia in Nantes, France. Every RT applications you built leaves a trace with the tasks and events states at time t. The goal is to generate Gantt Plots from this trace.

This project will allow you to plot you real-time jobs with a Gantt Diagram for :

- Already defined periods
- Trampoline posix's traces
- Tasks sets with defined Computation Times, Periods and Deadlines and a chosen algorithms (Rate Monotonic, Deadline Monotonic... )
