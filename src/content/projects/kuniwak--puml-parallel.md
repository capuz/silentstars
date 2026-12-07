---
repo: "Kuniwak/puml-parallel"
name: "puml-parallel"
description: "Composing multiple PlantUML state diagrams in parallel with synchronization events"
readmeQualityOk: true
url: "https://github.com/Kuniwak/puml-parallel"
homepage: "https://kuniwak.github.io/puml-parallel/"
language: "Go"
languages: ["Go"]
languagePcts: [76]
topics: ["plantuml", "csp", "livelock-free", "refinement"]
stars: 9
forks: 1
openIssues: 13
closedIssues: 69
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-07-17T07:16:39Z"
lastCommitAt: "2026-12-07T10:32:25Z"
lastReleaseAt: "2026-06-26T11:16:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 77
maintainers: ["Kuniwak"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1021289264/427d2ff6-cb73-48e3-9239-f4965455f764"
---

# PlantUML Interface Parallel

A Go tool for composing multiple PlantUML state diagrams in parallel with synchronization events, following CSP (Communicating Sequential Processes) semantics.

## Overview

This tool takes multiple Composable State Diagram files and composes them into a single parallel state diagram with specified synchronization events. The composition follows CSP interface parallel semantics.

## Installation

Download binaries from [Releases](https://github.com/Kuniwak/puml-parallel/releases).

Or build a tool with Go, for example:

```console
$ go install github.com/Kuniwak/puml-parallel/v14/tools/csdfparallel@latest
```

The module path ends in `/v3` since 3.0.0, as Go requires of a major version 2 or later.

## Tool index

`csdfhelp` prints the help of every tool in this repository as one Markdown
document, so a coding agent (or a newcomer) can learn the whole toolbox in one
call. `-short` narrows it to a one-line summary per tool.

```console
$ csdfhelp -short
$ csdfhelp
$ csdfhelp csdfparse csdfevents
```
