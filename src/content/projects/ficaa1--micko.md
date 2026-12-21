---
repo: "ficaa1/micko"
name: "micko"
description: "A TUI for Argo Workflows inspired by sofka/k9s"
readmeQualityOk: true
url: "https://github.com/ficaa1/micko"
homepage: "http://www.filipbiljic.com/micko/"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["argo", "argo-workflows", "bubbletea", "cli", "golang", "kubernetes", "terminal", "tui", "argoproj", "k8s"]
stars: 16
forks: 0
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-01T12:28:39Z"
lastCommitAt: "2026-12-21T11:04:14Z"
lastReleaseAt: "2026-10-28T16:36:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 42
maintainers: ["ficaa1", "ficaa1-micko-demo[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1399935439/8e256d7c-b57c-4a36-9f82-bea725f83a0b"
---

# micko

```text
    .---.                _        _
   ( o o )    _ __ ___  (_)  ___ | | __  ___
  ((  V  ))  | '_ ` _ \ | | / __|| |/ / / _ \
   (     )   | | | | | || || (__ |   < | (_) |
  ~~"~~~"~~  |_| |_| |_||_| \___||_|\_\ \___/
```

A keyboard-first terminal UI for [Argo Workflows](https://argoproj.github.io/workflows/).

## Features

- **Workflow list** with phase, progress and failure messages. Filters support completion and history. Use a query like `phase=failed param:env=prod` to match workflow fields and parameters.
- **Timeline** of each run as a Gantt chart, with the critical path marked
- **Explain** builds a local failure report from workflow data, pod logs and Kubernetes events.
- **Node tree** with retry attempts grouped under their Retry node and DAG tasks listed in dependency order. The exit handler has a separate tree.
- **Logs** are labelled by step and support search, filtering and piping. The **Events** view streams Kubernetes events.
- **Actions** require confirmation. Resume, suspend, retry, stop, terminate or delete a selected run or a group of marked runs.
