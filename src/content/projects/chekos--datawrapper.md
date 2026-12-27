---
repo: "chekos/Datawrapper"
name: "Datawrapper"
description: "A light-weight wrapper for the Datawrapper API."
readmeQualityOk: true
url: "https://github.com/chekos/Datawrapper"
homepage: "https://datawrapper.readthedocs.io"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["data-visualization", "python"]
stars: 98
forks: 28
openIssues: 15
closedIssues: 114
watchers: 2
contributors: 15
recentReleases: 0
createdAt: "2019-12-11T18:18:06Z"
lastCommitAt: "2026-12-27T15:27:07Z"
lastReleaseAt: "2023-09-26T20:14:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 51
maintainers: ["palewire", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/227431631/1bc81e00-20c4-11ea-80bc-38388168a1ef"
fundingLinks: ["GITHUB:https://github.com/chekos"]
discussionCount: 3
---

# datawrapper

A lightweight Python wrapper for the Datawrapper API

## Features

* A class for each chart type (bar, bullet bar, dual axis, election donut, grouped bar, split bar, stacked bar, arrow, dot plot, range plot, stacked column, grouped column, column, line, area, multiple column, multiple line, scatter, pie, donut, multiple pie, multiple donut, waterfall and table) that builds a chart from a `pandas.DataFrame`, then creates, updates, publishes and deletes it
* Fetch an existing chart with `get_chart()`, change it and save it
* Export charts as PNG, SVG or PDF, with another theme if you like, and in several sizes at once
* Work with maps, tables and newer chart types through `BaseChart` and the client methods
* Manage folders, workspaces and teams, and get and update users
* List your recently edited and published charts
* Get details about your account

## Installation

```bash
# With `uv` ...
uv add datawrapper

# or, if you prefer...
pip install datawrapper
```

## Quick Start

Create beautiful charts with type-safe, object-oriented Python:
