---
repo: "OpenPonk/openponk"
name: "openponk"
description: "The core of OpenPonk modeling platform"
readmeQualityOk: true
url: "https://github.com/OpenPonk/openponk"
homepage: "https://openponk.github.io/"
language: "Smalltalk"
languages: ["Smalltalk"]
languagePcts: [99]
topics: ["openponk", "modeling", "modeling-tool", "uml", "borm", "fsm"]
stars: 51
forks: 12
openIssues: 17
closedIssues: 102
watchers: 5
contributors: 9
recentReleases: 0
createdAt: "2016-08-21T10:17:24Z"
lastCommitAt: "2026-12-18T15:05:11Z"
lastReleaseAt: "2024-11-15T22:29:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 93
undervaluedScore: 56
maintainers: ["JanBliznicenko"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ab9d6bfafa582377c32b022ea2f16145e7d6ba0b3edc561903700747ce23fe0/OpenPonk/openponk"
---

# OpenPonk Modeling Platform

Core of the [OpenPonk](https://openponk.org) metamodeling platform and diagram workbench built in [Pharo](https://pharo.org) (Spec2 workbench GUI, Roassal3 diagram rendering, ViewModel/Controller/DiagramElement layers, persistence, and Undo/Redo).

## Download

Pre-built portable desktop archives (all plugins or individual notations for Windows, Linux, and macOS) are available at [openponk.org/#download](https://openponk.org/#download).

## Installation

See [openponk.org/#direct-installation](https://openponk.org/#direct-installation) for the supported Pharo version and all-in-one installation (`OpenPonkPlugins`).

To load only the core platform into Pharo:

```smalltalk
Metacello new
	baseline: 'OpenPonk';
	repository: 'github://OpenPonk/openponk';
	load.
```
