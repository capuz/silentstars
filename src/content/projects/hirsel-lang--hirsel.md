---
repo: "hirsel-lang/hirsel"
name: "hirsel"
description: "Good fences make fast systems."
readmeQualityOk: true
url: "https://github.com/hirsel-lang/hirsel"
homepage: "https://hirsel.ai"
language: "C"
languages: ["C"]
languagePcts: [32]
topics: ["compiler", "programming-language", "systems-programming"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 37
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-16T21:06:05Z"
lastCommitAt: "2026-12-27T12:47:37Z"
lastReleaseAt: "2026-12-07T20:48:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 67
maintainers: ["SamGalanakis"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1422671043/39b85089-aea1-47bc-9fb3-765e6d0f0609"
discussionCount: 0
---

Hirsel compiles to native code with no garbage collector, no lifetime annotations, and no ambient authority: every file, socket, and clock enters as an explicit parameter. Each service — a Place — keeps its typed ACID tables and live queries in one binary that runs locally or across a self-hosted Fleet.

[Install](#install) · [Why Hirsel](https://github.com/hirsel-lang/hirsel/blob/HEAD/docs/WHY.md) · [Status](https://github.com/hirsel-lang/hirsel/blob/HEAD/docs/STATUS.md) · [Primer](https://github.com/hirsel-lang/hirsel/blob/HEAD/docs/PRIMER.md) · [Cookbook](https://github.com/hirsel-lang/hirsel/blob/HEAD/docs/COOKBOOK.md) · [Docs](https://github.com/hirsel-lang/hirsel/blob/HEAD/docs/index.md) · [Spec](https://github.com/hirsel-lang/hirsel/blob/HEAD/docs/spec/index.md)

## Install

```sh
curl -fsSL https://github.com/hirsel-lang/hirsel/releases/download/v0.5.2-pre/install.sh | env HIRSEL_VERSION=v0.5.2-pre sh
```
