---
repo: "Kuniwak/puml-parallel"
name: "puml-parallel"
description: "Composing multiple PlantUML state diagrams in parallel with synchronization events"
readmeQualityOk: true
url: "https://github.com/Kuniwak/puml-parallel"
homepage: "https://kuniwak.github.io/puml-parallel/"
language: "Go"
languages: ["Go", "Python"]
languagePcts: [74, 21]
topics: ["plantuml", "csp", "livelock-free", "refinement"]
stars: 9
forks: 1
openIssues: 2
closedIssues: 65
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-07-17T07:16:39Z"
lastCommitAt: "2026-12-05T12:27:14Z"
lastReleaseAt: "2026-06-26T11:16:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 79
maintainers: ["cc-kuniwak"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc11491594346c8edd988435f3605f9a499afa72c92fda7a88bcb7840a85e209/Kuniwak/puml-parallel"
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
