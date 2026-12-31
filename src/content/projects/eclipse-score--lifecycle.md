---
repo: "eclipse-score/lifecycle"
name: "lifecycle"
description: "Repository for the lifecycle feature"
readmeQualityOk: true
url: "https://github.com/eclipse-score/lifecycle"
homepage: "https://eclipse-score.github.io/lifecycle"
language: "C++"
languages: ["C++"]
languagePcts: [71]
stars: 10
forks: 44
openIssues: 181
closedIssues: 340
watchers: 1
contributors: 67
recentReleases: 7
createdAt: "2025-09-09T09:52:08Z"
lastCommitAt: "2026-12-30T08:49:57Z"
lastReleaseAt: "2026-12-09T11:11:36Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 93
maintainers: ["arkjedrz", "NicolasFussberger", "eclipse-score-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/888c682d4a1bbd6f31e02890ae26d4f7570471539a12b3676f80d2ca3ffa4ffb/eclipse-score/lifecycle"
postedAt: "2026-08-31T10:05:29.134Z"
---

# Lifecycle & Health

## Overview

Portable and high-performance implementation of the Lifecycle feature for the S-CORE project.

High level functionality provided by Lifecycle:

* **Launch Manager**
    * **Portability**: LaunchManager works with multiple operating systems including Linux and QNX8.
    * **Component Lifecycle Control**: Spawning and terminating OS processes according to their configured parameters (executable path, user/group identity, environment, scheduling policy, etc.).
    * **Run Target Management**: Determining which components are active at any given time by activating and deactivating named Run Targets in response to requests from a StateManager.
    * **Dependency Resolution**: Ensuring components start and stop in the correct order based on declared startup and shutdown dependencies.
    * **Failure Recovery**: Detecting unexpected process termination and executing configured recovery actions such as restarting a component or switching to a recovery Run Target.
    * **External Watchdog Integration**: Integrate custom watchdog connection via bazel label flag.
